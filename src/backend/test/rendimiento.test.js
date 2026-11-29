// Pruebas de rendimiento: tiempos de respuesta de la API con un colegio completo de datos sintéticos
// (10 cursos, unos 290 alumnos, 60 días de asistencia y unas 6.400 notas; ver db/datos-sinteticos.js).
//
// Cada endpoint se llama varias veces y se mide el percentil 95 (el 95 % de las respuestas tarda menos que eso).
// Los límites son holgados para que la prueba no falle por la velocidad de la máquina de GitHub Actions,
// pero detectan si un cambio vuelve lenta una consulta (por ejemplo, una consulta por alumno en vez de una por curso).
//
// Para guardar los tiempos medidos en un archivo:  REPORTE_RENDIMIENTO=rendimiento.json npm test
process.env.DATOS_SINTETICOS = '1';

const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { pool, request, app, token, api, fecha } = require('./helpers');
const { CORREOS_DEMO } = require('../db/datos-sinteticos');

const REPETICIONES = 30;
const resultados = [];

let profesor, apoderado, admin, apoderadoSintetico, cursoGrande, alumnoGrande;

before(async () => {
    await pool.ready;
    [profesor, apoderado, admin] = await Promise.all([token('profesor'), token('apoderado'), token('admin')]);
    const { rows } = await pool.query(
        'SELECT u.email, aa.alumno_id FROM usuarios u JOIN apoderado_alumno aa ON aa.usuario_id = u.id WHERE u.email <> ALL($1::text[]) ORDER BY u.id LIMIT 1',
        [CORREOS_DEMO]
    );
    const login = await request(app).post('/api/auth/login').send({ email: rows[0].email, password: 'apoderado123' });
    apoderadoSintetico = login.body.token;
    alumnoGrande = rows[0].alumno_id;
    // El curso más numeroso de la profesora de demostración
    cursoGrande = (await pool.query(
        `SELECT c.id FROM cursos c JOIN profesor_cursos pc ON pc.curso_id = c.id JOIN usuarios u ON u.id = pc.usuario_id
         JOIN alumnos a ON a.curso_id = c.id WHERE u.email = 'profesor@salaabierta.cl' GROUP BY c.id ORDER BY count(*) DESC LIMIT 1`
    )).rows[0].id;
});

after(() => {
    if (process.env.REPORTE_RENDIMIENTO) fs.writeFileSync(process.env.REPORTE_RENDIMIENTO, JSON.stringify(resultados, null, 2));
});

const percentil = (tiempos, p) => {
    const orden = [...tiempos].sort((a, b) => a - b);
    return orden[Math.min(orden.length - 1, Math.ceil((p / 100) * orden.length) - 1)];
};

// Llama n veces a la petición, comprueba el código HTTP y registra los tiempos
async function medir(t, nombre, peticion, { limiteP95, repeticiones = REPETICIONES, estado = 200 }) {
    const tiempos = [];
    for (let i = 0; i < repeticiones; i++) {
        const inicio = performance.now();
        const res = await peticion(i);
        tiempos.push(performance.now() - inicio);
        assert.equal(res.status, estado, `${nombre}: respondió ${res.status}`);
    }
    const r = {
        prueba: nombre,
        repeticiones,
        promedio_ms: Math.round(tiempos.reduce((a, b) => a + b, 0) / tiempos.length),
        p95_ms: Math.round(percentil(tiempos, 95)),
        max_ms: Math.round(Math.max(...tiempos)),
        limite_p95_ms: limiteP95,
    };
    resultados.push(r);
    t.diagnostic(`${nombre}: promedio ${r.promedio_ms} ms · p95 ${r.p95_ms} ms (límite ${limiteP95} ms)`);
    assert.ok(r.p95_ms <= limiteP95, `${nombre}: p95 de ${r.p95_ms} ms supera el límite de ${limiteP95} ms`);
}

test('los datos sintéticos representan un colegio completo', async () => {
    const contar = async (tabla) => (await pool.query(`SELECT count(*)::int AS n FROM ${tabla}`)).rows[0].n;
    assert.equal(await contar('cursos'), 10);
    assert.ok((await contar('alumnos')) >= 250);
    assert.ok((await contar('asistencia')) >= 15000);
    assert.ok((await contar('calificaciones')) >= 5000);
    // Los usuarios de demostración siguen siendo únicos y todos los correos usan el dominio del colegio
    const { rows } = await pool.query('SELECT count(*)::int AS n FROM usuarios WHERE email = ANY($1::text[])', [CORREOS_DEMO]);
    assert.equal(rows[0].n, 4);
    const { rows: otros } = await pool.query("SELECT count(*)::int AS n FROM usuarios WHERE email NOT LIKE '%@salaabierta.cl' OR email LIKE '%sintetico%'");
    assert.equal(otros[0].n, 0);
});

test('inicio de sesión (incluye bcrypt, lento a propósito)', (t) =>
    medir(t, 'POST /api/auth/login', () => request(app).post('/api/auth/login').send({ email: 'profesor@salaabierta.cl', password: 'profesor123' }), {
        limiteP95: 1000,
        repeticiones: 10,
    }));

test('resumen del colegio para la dirección (todos los cursos)', (t) =>
    medir(t, 'GET /api/direccion/resumen', () => api(admin).get('/api/direccion/resumen'), { limiteP95: 1500 }));

test('lista de alumnos de un curso de 30 alumnos', (t) =>
    medir(t, 'GET /api/cursos/:id/alumnos', () => api(profesor).get(`/api/cursos/${cursoGrande}/alumnos`), { limiteP95: 300 }));

test('asistencia del día de un curso completo', (t) =>
    medir(t, 'GET /api/cursos/:id/asistencia', () => api(profesor).get(`/api/cursos/${cursoGrande}/asistencia?fecha=${fecha(0)}`), { limiteP95: 300 }));

test('guardar la asistencia de todo un curso (transacción con auditoría y alertas)', async (t) => {
    const { rows } = await pool.query('SELECT id FROM alumnos WHERE curso_id = $1 ORDER BY id', [cursoGrande]);
    const estados = ['presente', 'ausente'];
    await medir(
        t,
        'PUT /api/cursos/:id/asistencia (30 alumnos)',
        // Cada repetición cambia el estado de todos, para que siempre se escriba y se audite
        (i) => api(profesor).put(`/api/cursos/${cursoGrande}/asistencia`, {
            fecha: fecha(0),
            registros: rows.map((a) => ({ alumno_id: a.id, estado: estados[i % 2] })),
        }),
        { limiteP95: 3000, repeticiones: 10 }
    );
});

test('notas de un alumno con un semestre de evaluaciones', (t) =>
    medir(t, 'GET /api/alumnos/:id/calificaciones', () => api(apoderadoSintetico).get(`/api/alumnos/${alumnoGrande}/calificaciones`), { limiteP95: 300 }));

test('asistencia de un alumno (60 días)', (t) =>
    medir(t, 'GET /api/alumnos/:id/asistencia', () => api(apoderadoSintetico).get(`/api/alumnos/${alumnoGrande}/asistencia`), { limiteP95: 300 }));

test('inicio del apoderado', (t) =>
    medir(t, 'GET /api/apoderado/resumen', () => api(apoderado).get('/api/apoderado/resumen'), { limiteP95: 500 }));

test('muro del curso con confirmaciones de lectura', (t) =>
    medir(t, 'GET /api/cursos/:id/anuncios', () => api(profesor).get(`/api/cursos/${cursoGrande}/anuncios`), { limiteP95: 300 }));

test('alertas tempranas de todos los cursos del profesor', (t) =>
    medir(t, 'GET /api/alertas', () => api(profesor).get('/api/alertas'), { limiteP95: 500 }));

test('registro de auditoría', (t) =>
    medir(t, 'GET /api/auditoria', () => api(admin).get('/api/auditoria'), { limiteP95: 800 }));

test('50 apoderados consultando al mismo tiempo', async (t) => {
    const inicio = performance.now();
    const respuestas = await Promise.all(Array.from({ length: 50 }, () => api(apoderado).get('/api/apoderado/resumen')));
    const total = performance.now() - inicio;
    assert.ok(respuestas.every((r) => r.status === 200));
    resultados.push({ prueba: '50 consultas simultáneas a /api/apoderado/resumen', repeticiones: 50, total_ms: Math.round(total), limite_total_ms: 10000 });
    t.diagnostic(`50 consultas simultáneas: ${Math.round(total)} ms en total`);
    assert.ok(total <= 10000, `50 consultas simultáneas tardaron ${Math.round(total)} ms`);
});
