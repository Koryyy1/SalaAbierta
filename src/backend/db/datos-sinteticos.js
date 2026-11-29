// Datos sintéticos de un colegio completo de educación básica (1° a 8° Básico).
//
// Sirven para probar la app con un volumen realista (unos 300 alumnos, un semestre de asistencia y notas)
// y para las pruebas de rendimiento. Todos los nombres se arman al azar combinando listas de nombres y
// apellidos comunes en Chile: no corresponden a personas reales (Ley 19.628 / Ley 21.719).
//
// El generador usa una semilla fija, así que siempre produce exactamente los mismos datos.
// Los usuarios de demostración (profesor@, apoderado@, apoderado2@, admin@) no cambian.
const bcrypt = require('bcryptjs');

const SEMILLA = 20261129;
const DOMINIO = 'salaabierta.cl';
const DOMINIO_ANTERIOR = 'sintetico.salaabierta.cl';
// Correos de los usuarios de demostración: los sintéticos nunca los repiten
const CORREOS_DEMO = ['profesor', 'apoderado', 'apoderado2', 'admin'].map((u) => `${u}@${DOMINIO}`);
const DIAS_HABILES = 60; // unas 12 semanas de clases
const EVALUACIONES_POR_ASIGNATURA = 4;

// Cursos nuevos. Los dos de la demostración (5° Básico A y 6° Básico B) también reciben alumnos.
const CURSOS_NUEVOS = ['1° Básico A', '2° Básico A', '3° Básico A', '4° Básico A', '5° Básico B', '6° Básico A', '7° Básico A', '8° Básico A'];
const CURSOS_DEMO = ['5° Básico A', '6° Básico B'];
const ALUMNOS_POR_CURSO = [26, 32]; // rango
const ASIGNATURAS_JEFE = ['Matemática', 'Lenguaje', 'Ciencias', 'Historia'];
const ASIGNATURAS_ESPECIALISTA = { 'Inglés': 'Inglés', 'Educación Física': 'Educación Física' };

const NOMBRES = [
    'Agustín', 'Martina', 'Tomás', 'Isidora', 'Vicente', 'Florencia', 'Maximiliano', 'Emilia', 'Joaquín', 'Trinidad',
    'Lucas', 'Catalina', 'Benjamín', 'Antonella', 'Gaspar', 'Amanda', 'Matías', 'Josefa', 'Cristóbal', 'Valentina',
    'Felipe', 'Agustina', 'Diego', 'Fernanda', 'Santiago', 'Ignacia', 'Facundo', 'Rafaela', 'Alonso', 'Constanza',
    'Bastián', 'Francisca', 'Renato', 'Javiera', 'León', 'Maite', 'Julián', 'Colomba', 'Damián', 'Sofía',
    'Emiliano', 'Pía', 'Ignacio', 'Antonia', 'Lautaro', 'Elisa', 'Simón', 'Monserrat', 'Bruno', 'Laura',
];
const APELLIDOS = [
    'González', 'Muñoz', 'Rojas', 'Díaz', 'Pérez', 'Soto', 'Contreras', 'Silva', 'Martínez', 'Sepúlveda',
    'Morales', 'Rodríguez', 'López', 'Fuentes', 'Hernández', 'Torres', 'Araya', 'Flores', 'Espinoza', 'Valenzuela',
    'Castillo', 'Tapia', 'Reyes', 'Gutiérrez', 'Castro', 'Pizarro', 'Álvarez', 'Vásquez', 'Sánchez', 'Fernández',
    'Ramírez', 'Carrasco', 'Gómez', 'Cortés', 'Herrera', 'Núñez', 'Jara', 'Vergara', 'Rivera', 'Figueroa',
];
const NOMBRES_ADULTOS = [
    'Claudia', 'Rodrigo', 'Paola', 'Cristián', 'Andrea', 'Mauricio', 'Carolina', 'Gonzalo', 'Daniela', 'Patricio',
    'Lorena', 'Marcelo', 'Verónica', 'Alejandro', 'Ximena', 'Sebastián', 'Natalia', 'Francisco', 'Marcela', 'Jorge',
];

const EVALUACIONES = {
    'Matemática': ['Prueba: números y operaciones', 'Control de geometría', 'Guía de problemas', 'Prueba: fracciones y decimales'],
    'Lenguaje': ['Control de lectura', 'Comprensión lectora', 'Producción de texto', 'Disertación'],
    'Ciencias': ['Informe de laboratorio', 'Prueba: seres vivos', 'Maqueta', 'Control: materia y energía'],
    'Historia': ['Prueba: pueblos originarios', 'Trabajo de investigación', 'Línea de tiempo', 'Control de mapas'],
    'Inglés': ['Vocabulary quiz', 'Listening test', 'Oral presentation', 'Reading test'],
    'Educación Física': ['Circuito motor', 'Evaluación de resistencia', 'Juegos colectivos', 'Coordinación'],
};

const ANOTACIONES = {
    positiva: [
        'Destacó por su participación en clases.',
        'Ayudó a un compañero que tenía dificultades con la materia.',
        'Presentó un trabajo muy completo y ordenado.',
        'Mostró una actitud de respeto y compañerismo durante la salida pedagógica.',
        'Mejoró notablemente su desempeño en las últimas semanas.',
    ],
    negativa: [
        'No trajo los materiales solicitados para la clase.',
        'Interrumpió reiteradamente la clase.',
        'No entregó la tarea en la fecha acordada.',
        'Usó el celular durante la clase sin autorización.',
    ],
    observacion: [
        'Se observa cansancio durante la jornada; se sugiere conversar con el apoderado.',
        'Le cuesta concentrarse en las actividades individuales.',
        'Se recomienda reforzar la lectura en casa.',
    ],
};

const ANUNCIOS = [
    ['Reunión de apoderados', 'Les recordamos la reunión de apoderados del próximo miércoles a las 19:00 en la sala del curso. Se revisará el avance del semestre.'],
    ['Salida pedagógica', 'El curso realizará una salida pedagógica al Museo Nacional de Historia Natural. Se enviará la autorización con los detalles.'],
    ['Materiales para Artes', 'Para la próxima clase de Artes Visuales se necesita: témperas, pinceles y un block de dibujo.'],
    ['Semana de evaluaciones', 'La próxima semana hay evaluaciones de Matemática y Lenguaje. Les pedimos apoyar el estudio en casa.'],
    ['Día del libro', 'Celebraremos el día del libro: cada estudiante puede traer su libro favorito para compartirlo con el curso.'],
    ['Campaña solidaria', 'Estamos reuniendo alimentos no perecibles para una campaña solidaria. Se reciben hasta el viernes.'],
];
const COMENTARIOS = [
    'Muchas gracias por el aviso.',
    '¿Se puede enviar la autorización firmada por correo?',
    'Recibido, gracias profesora.',
    'Mi hijo no podrá asistir ese día por un control médico.',
    'Gracias, ahí estaremos.',
];

// Generador pseudoaleatorio con semilla (mulberry32): los datos son siempre los mismos
function generador(semilla) {
    let a = semilla >>> 0;
    const azar = () => {
        a = (a + 0x6d2b79f5) >>> 0;
        let t = a;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    const entero = (min, max) => min + Math.floor(azar() * (max - min + 1));
    const elegir = (lista) => lista[Math.floor(azar() * lista.length)];
    // Distribución normal (Box-Muller) para que las notas se parezcan a las de un curso real
    const normal = (media, desviacion) => media + desviacion * Math.sqrt(-2 * Math.log(1 - azar())) * Math.cos(2 * Math.PI * azar());
    return { azar, entero, elegir, normal };
}

function quitarTildes(texto) {
    return texto.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
}

// Fechas AAAA-MM-DD de los últimos n días hábiles (lunes a viernes), en la zona horaria del colegio
function diasHabiles(n) {
    const hoy = new Date().toLocaleDateString('en-CA', { timeZone: process.env.ZONA_HORARIA || 'America/Santiago' });
    const d = new Date(`${hoy}T12:00:00Z`);
    const fechas = [];
    while (fechas.length < n) {
        d.setUTCDate(d.getUTCDate() - 1);
        const dia = d.getUTCDay();
        if (dia !== 0 && dia !== 6) fechas.push(d.toISOString().slice(0, 10));
    }
    return fechas.reverse(); // de la más antigua a la más reciente
}

// Inserta muchas filas con pocos viajes a la base de datos
async function insertarLote(db, tabla, columnas, filas) {
    const porLote = Math.floor(900 / columnas.length);
    for (let i = 0; i < filas.length; i += porLote) {
        const lote = filas.slice(i, i + porLote);
        const valores = lote.map((_, f) => `(${columnas.map((_, c) => `$${f * columnas.length + c + 1}`).join(', ')})`);
        await db.query(`INSERT INTO ${tabla} (${columnas.join(', ')}) VALUES ${valores.join(', ')}`, lote.flat());
    }
}

// Horario semanal: el profesor jefe hace las asignaturas troncales y los especialistas el resto
function horarioCurso(r) {
    const base = [
        ['Matemática', 'Matemática', 'Lenguaje', 'Lenguaje', 'Ciencias', 'Ciencias', 'Inglés', 'Inglés'],
        ['Lenguaje', 'Lenguaje', 'Matemática', 'Matemática', 'Historia', 'Historia', 'Educación Física', 'Educación Física'],
        ['Ciencias', 'Ciencias', 'Inglés', 'Inglés', 'Matemática', 'Matemática', 'Artes Visuales', 'Artes Visuales'],
        ['Historia', 'Historia', 'Lenguaje', 'Lenguaje', 'Música', 'Música', 'Tecnología', 'Tecnología'],
        ['Matemática', 'Matemática', 'Lenguaje', 'Lenguaje', 'Orientación', 'Orientación'],
    ];
    // Cada curso rota el orden de los días para que los horarios no sean idénticos
    // (el viernes, de media jornada, queda igual)
    const giro = r.entero(0, 3);
    return base.map((dia, d) => (d === 4 ? dia : base[(d + giro) % 4]));
}

const BLOQUES = [
    ['08:00', '08:45'], ['08:45', '09:30'], ['09:50', '10:35'], ['10:35', '11:20'],
    ['11:40', '12:25'], ['12:25', '13:10'], ['14:00', '14:45'], ['14:45', '15:30'],
];

async function cargarDatosSinteticos(db) {
    // Bases creadas con la primera versión usaban correos @sintetico.salaabierta.cl: pasan al dominio del colegio
    await db.query(
        `UPDATE usuarios SET email = replace(email, '@${DOMINIO_ANTERIOR}', '@${DOMINIO}') WHERE email LIKE '%@${DOMINIO_ANTERIOR}'`
    );
    // Ya cargados (por ejemplo, al reiniciar la API): no se repiten
    const { rows: hay } = await db.query('SELECT 1 FROM cursos WHERE nombre = $1', [CURSOS_NUEVOS[0]]);
    if (hay.length) return false;

    const r = generador(SEMILLA);
    const rol = async (nombre) => (await db.query('SELECT id FROM roles WHERE nombre = $1', [nombre])).rows[0].id;
    const insertar = async (sql, params) => (await db.query(sql + ' RETURNING id', params)).rows[0].id;
    const asignaturaId = new Map((await db.query('SELECT id, nombre FROM asignaturas')).rows.map((a) => [a.nombre, a.id]));
    const rolProfesor = await rol('Profesor');
    const rolApoderado = await rol('Apoderado');
    // Misma contraseña que los usuarios de demostración; se calcula una sola vez porque bcrypt es lento a propósito
    const claveProfesor = bcrypt.hashSync('profesor123', 10);
    const claveApoderado = bcrypt.hashSync('apoderado123', 10);
    const emails = new Set(CORREOS_DEMO);
    const correo = (nombre, apellido) => {
        const base = `${quitarTildes(nombre)}.${quitarTildes(apellido)}`;
        let email = `${base}@${DOMINIO}`;
        for (let n = 2; emails.has(email); n++) email = `${base}${n}@${DOMINIO}`;
        emails.add(email);
        return email;
    };
    const persona = (lista) => [r.elegir(lista), r.elegir(APELLIDOS)];

    // Cursos: los nuevos se crean; los de la demostración se reutilizan
    const cursos = [];
    for (const nombre of CURSOS_DEMO) {
        const { rows } = await db.query('SELECT id FROM cursos WHERE nombre = $1', [nombre]);
        if (rows.length) cursos.push({ id: rows[0].id, nombre, demo: true });
    }
    for (const nombre of CURSOS_NUEVOS) cursos.push({ id: await insertar('INSERT INTO cursos (nombre) VALUES ($1)', [nombre]), nombre, demo: false });

    // Profesores: uno jefe por curso nuevo y dos especialistas que hacen clases en todos los cursos
    const profesor = async () => {
        const [nombre, apellido] = persona(NOMBRES_ADULTOS);
        return insertar('INSERT INTO usuarios (nombre, email, password_hash, rol_id) VALUES ($1, $2, $3, $4)', [
            `${nombre} ${apellido}`, correo(nombre, apellido), claveProfesor, rolProfesor,
        ]);
    };
    const especialistas = {};
    for (const asignatura of Object.keys(ASIGNATURAS_ESPECIALISTA)) especialistas[asignatura] = await profesor();
    const { rows: demo } = await db.query("SELECT id FROM usuarios WHERE email = 'profesor@salaabierta.cl'");
    const profesorDemo = demo[0]?.id;

    const profesorCursos = [];
    const profesorAsignaturas = [];
    const horario = [];
    for (const curso of cursos) {
        curso.docentes = {}; // asignatura -> profesor que la evalúa
        if (!curso.demo) {
            const jefe = await profesor();
            profesorCursos.push([jefe, curso.id]);
            for (const a of ASIGNATURAS_JEFE) {
                profesorAsignaturas.push([jefe, curso.id, asignaturaId.get(a)]);
                curso.docentes[a] = jefe;
            }
            for (const [d, dia] of horarioCurso(r).entries()) {
                for (const [b, a] of dia.entries()) horario.push([curso.id, d + 1, b + 1, BLOQUES[b][0], BLOQUES[b][1], asignaturaId.get(a)]);
            }
        } else if (profesorDemo) {
            // En los cursos de la demostración, la profesora Marcela Soto mantiene sus asignaturas
            const { rows } = await db.query(
                'SELECT a.nombre FROM profesor_asignaturas pa JOIN asignaturas a ON a.id = pa.asignatura_id WHERE pa.usuario_id = $1 AND pa.curso_id = $2',
                [profesorDemo, curso.id]
            );
            for (const { nombre } of rows) curso.docentes[nombre] = profesorDemo;
        }
        for (const [a, prof] of Object.entries(especialistas)) {
            profesorCursos.push([prof, curso.id]);
            profesorAsignaturas.push([prof, curso.id, asignaturaId.get(a)]);
            curso.docentes[a] = prof;
        }
    }
    await insertarLote(db, 'profesor_cursos', ['usuario_id', 'curso_id'], profesorCursos);
    await insertarLote(db, 'profesor_asignaturas', ['usuario_id', 'curso_id', 'asignatura_id'], profesorAsignaturas);
    await insertarLote(db, 'horario', ['curso_id', 'dia', 'bloque', 'hora_inicio', 'hora_fin', 'asignatura_id'], horario);

    // Alumnos y apoderados (alrededor de 1 de cada 10 familias tiene dos hijos en el colegio)
    const fechas = diasHabiles(DIAS_HABILES);
    const asistencia = [];
    const calificaciones = [];
    const anotaciones = [];
    const familias = [];
    const vinculos = [];
    for (const curso of cursos) {
        const nombres = new Set((await db.query('SELECT nombre FROM alumnos WHERE curso_id = $1', [curso.id])).rows.map((a) => a.nombre));
        const total = r.entero(ALUMNOS_POR_CURSO[0], ALUMNOS_POR_CURSO[1]) - nombres.size;
        curso.apoderados = [];
        for (let i = 0; i < total; i++) {
            let nombre;
            let apellido;
            do {
                [nombre, apellido] = persona(NOMBRES);
                apellido = `${apellido} ${r.elegir(APELLIDOS)}`;
            } while (nombres.has(`${nombre} ${apellido}`));
            nombres.add(`${nombre} ${apellido}`);
            const alumno = await insertar('INSERT INTO alumnos (nombre, curso_id) VALUES ($1, $2)', [`${nombre} ${apellido}`, curso.id]);

            // Hermano de una familia ya creada (mismo primer apellido) o familia nueva
            const primerApellido = apellido.split(' ')[0];
            const hermana = familias.find((f) => f.apellido === primerApellido && f.hijos < 2 && f.curso !== curso.id);
            let apoderado;
            if (hermana && r.azar() < 0.5) {
                apoderado = hermana.id;
                hermana.hijos++;
            } else {
                const adulto = r.elegir(NOMBRES_ADULTOS);
                apoderado = await insertar('INSERT INTO usuarios (nombre, email, password_hash, rol_id) VALUES ($1, $2, $3, $4)', [
                    `${adulto} ${primerApellido}`, correo(adulto, primerApellido), claveApoderado, rolApoderado,
                ]);
                familias.push({ id: apoderado, apellido: primerApellido, hijos: 1, curso: curso.id });
            }
            vinculos.push([apoderado, alumno]);
            if (!curso.apoderados.includes(apoderado)) curso.apoderados.push(apoderado);

            // Perfil del alumno: la mayoría con buen rendimiento y asistencia; algunos con dificultades (alertas HU010)
            const dificultad = r.azar();
            const promedioBase = dificultad < 0.07 ? r.normal(3.7, 0.3) : r.normal(5.5, 0.5);
            const asistenciaBase = dificultad > 0.92 ? r.normal(0.8, 0.04) : r.normal(0.95, 0.025);

            for (const fecha of fechas) {
                const x = r.azar();
                const faltas = 1 - Math.min(0.995, asistenciaBase);
                const estado = x < faltas * 0.75 ? 'ausente' : x < faltas ? 'justificado' : x < faltas + 0.03 ? 'atrasado' : 'presente';
                asistencia.push([alumno, fecha, estado]);
            }
            for (const [asignatura, docente] of Object.entries(curso.docentes)) {
                const nombresEval = EVALUACIONES[asignatura] ?? EVALUACIONES['Matemática'];
                for (let e = 0; e < EVALUACIONES_POR_ASIGNATURA; e++) {
                    const nota = Math.min(7, Math.max(1, Math.round(r.normal(promedioBase, 0.6) * 10) / 10));
                    const fecha = fechas[Math.min(fechas.length - 1, Math.floor(((e + 1) * fechas.length) / (EVALUACIONES_POR_ASIGNATURA + 1)))];
                    calificaciones.push([alumno, asignatura, nombresEval[e % nombresEval.length], nota.toFixed(1), fecha, docente]);
                }
            }
            const cantidad = r.entero(0, 3);
            for (let k = 0; k < cantidad; k++) {
                const tipo = r.azar() < 0.55 ? 'positiva' : r.azar() < 0.7 ? 'negativa' : 'observacion';
                const docente = r.elegir(Object.values(curso.docentes));
                anotaciones.push([alumno, tipo, r.elegir(ANOTACIONES[tipo]), r.elegir(fechas), docente]);
            }
        }
    }
    await insertarLote(db, 'apoderado_alumno', ['usuario_id', 'alumno_id'], vinculos);
    await insertarLote(db, 'asistencia', ['alumno_id', 'fecha', 'estado'], asistencia);
    await insertarLote(db, 'calificaciones', ['alumno_id', 'asignatura', 'descripcion', 'nota', 'fecha', 'profesor_id'], calificaciones);
    await insertarLote(db, 'anotaciones', ['alumno_id', 'tipo', 'descripcion', 'fecha', 'profesor_id'], anotaciones);

    // Muro: 3 a 5 anuncios por curso, con confirmaciones de lectura y algunos comentarios
    for (const curso of cursos.filter((c) => !c.demo)) {
        const autor = curso.docentes['Matemática'];
        const elegidos = [...ANUNCIOS].sort(() => r.azar() - 0.5).slice(0, r.entero(3, 5));
        for (const [i, [titulo, contenido]] of elegidos.entries()) {
            const creado = `${fechas[fechas.length - 1 - i * 7]} ${String(r.entero(8, 17)).padStart(2, '0')}:${String(r.entero(0, 59)).padStart(2, '0')}:00`;
            const anuncio = await insertar('INSERT INTO anuncios (curso_id, autor_id, titulo, contenido, creado_en) VALUES ($1, $2, $3, $4, $5)', [
                curso.id, autor, titulo, contenido, creado,
            ]);
            const lectores = curso.apoderados.filter(() => r.azar() < 0.6 + i * 0.08); // los anuncios antiguos tienen más lecturas
            await insertarLote(db, 'anuncio_confirmaciones', ['anuncio_id', 'usuario_id', 'creado_en'], lectores.map((u) => [anuncio, u, creado]));
            const comentaristas = lectores.filter(() => r.azar() < 0.08);
            await insertarLote(db, 'anuncio_comentarios', ['anuncio_id', 'usuario_id', 'contenido', 'creado_en'], comentaristas.map((u) => [anuncio, u, r.elegir(COMENTARIOS), creado]));
        }
    }
    return true;
}

// Se cargan siempre, salvo en las pruebas automáticas (que usan solo los datos de demostración)
// o si se desactivan con DATOS_SINTETICOS=0. Las pruebas de rendimiento los activan con DATOS_SINTETICOS=1.
function activados() {
    if (process.env.DATOS_SINTETICOS === '1') return true;
    if (process.env.DATOS_SINTETICOS === '0') return false;
    return process.env.NODE_ENV !== 'test';
}

module.exports = { cargarDatosSinteticos, activados, generador, diasHabiles, CORREOS_DEMO };
