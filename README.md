<p align="center">
  <img src="src/frontend/assets/images/logo-completo.png" alt="Logo de SalaAbierta: tres libros dentro de un óvalo" width="200">
</p>

<h1 align="center">SalaAbierta</h1>

<p align="center">
  <strong>App móvil y web que reúne en un solo lugar la gestión escolar y la comunicación entre el colegio y la familia.</strong><br>
  Proyecto de Título (Capstone PTY4614 · APT122) · DUOC UC · Sección 001D · 2026
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Expo-57-000020?logo=expo&logoColor=white" alt="Expo 57">
  <img src="https://img.shields.io/badge/React%20Native-0.86-61DAFB?logo=react&logoColor=black" alt="React Native 0.86">
  <img src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white" alt="TypeScript 6">
  <img src="https://img.shields.io/badge/Node.js-20%2B-5FA04E?logo=nodedotjs&logoColor=white" alt="Node.js 20 o superior">
  <img src="https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white" alt="Express 5">
  <img src="https://img.shields.io/badge/PostgreSQL-17-4169E1?logo=postgresql&logoColor=white" alt="PostgreSQL 17">
  <img src="https://img.shields.io/badge/Docker-Compose-2496ED?logo=docker&logoColor=white" alt="Docker Compose">
  <img src="https://img.shields.io/badge/IA-Google%20Gemini-8E75B2?logo=googlegemini&logoColor=white" alt="Google Gemini">
  <a href="https://github.com/Koryyy1/SalaAbierta/actions/workflows/ci.yml"><img src="https://github.com/Koryyy1/SalaAbierta/actions/workflows/ci.yml/badge.svg" alt="Estado de la integración continua"></a>
</p>

---

## 📑 Tabla de contenidos

1. [¿Qué es SalaAbierta?](#-qué-es-salaabierta)
2. [Problema y solución](#-problema-y-solución)
3. [Usuarios y funcionalidades](#-usuarios-y-funcionalidades)
4. [Tecnologías](#-tecnologías)
5. [Arquitectura](#-arquitectura)
6. [Estructura del repositorio](#-estructura-del-repositorio)
7. [Documentación por fase](#-documentación-por-fase)
8. [Instalación y ejecución](#-instalación-y-ejecución)
9. [Usuarios de demostración](#-usuarios-de-demostración)
10. [Pruebas](#-pruebas)
11. [API](#-api)
12. [Alcance](#-alcance)
13. [Seguridad y privacidad](#-seguridad-y-privacidad)
14. [Metodología](#-metodología)
15. [Equipo](#-equipo)

---

## 🔎 ¿Qué es SalaAbierta?

**SalaAbierta** es una aplicación para colegios de educación básica que **centraliza** el registro de asistencia, notas y anotaciones, y la **comunicación** entre profesores y apoderados.

Cada cambio en un dato sensible queda **registrado** con su autor. Además, la app avisa a tiempo cuando un alumno baja su rendimiento y ofrece **Sali**, una asistente con inteligencia artificial que responde las dudas de los apoderados en lenguaje simple.

## 💡 Problema y solución

### El problema

- **Registro disperso:** la información del colegio vive en papel, planillas y grupos de WhatsApp, sin un orden común.
- **Sin trazabilidad:** cuando una nota o una asistencia cambia, no queda registro de quién lo hizo ni cuándo.
- **Avisos sin acuse:** los comunicados se pierden y el colegio no sabe si la familia los leyó.
- **Brecha digital:** muchos apoderados quedan fuera por herramientas difíciles de usar.

### La solución

SalaAbierta reúne todo en una sola plataforma:

1. El **profesor** pasa lista, registra notas y anotaciones y publica en el muro del curso.
2. El **apoderado** ve al instante la información de sus pupilos, confirma los anuncios y emite certificados.
3. La **dirección** revisa un resumen del colegio y la auditoría de cada cambio.
4. **Sali** responde dudas sin entregar datos personales a la IA.

> **La trazabilidad es el centro del producto:** cada nota, asistencia y anotación se guarda junto con su registro de auditoría (quién, cuándo, valor anterior y nuevo), y nadie puede editar ni borrar ese registro.

## 👥 Usuarios y funcionalidades

| Rol | ¿Qué puede hacer? |
| :--- | :--- |
| **Profesor** | Pasar lista por curso, registrar y editar notas, escribir anotaciones, publicar anuncios en el muro, ver quiénes confirmaron cada anuncio, revisar alertas tempranas de sus alumnos y ver el horario de sus cursos. |
| **Apoderado** | Ver notas, asistencia, anotaciones y horario de sus pupilos (solo de ellos), leer y confirmar los anuncios, comentar, emitir certificados con código de verificación y conversar con Sali. |
| **Dirección** (Administrador) | Ver el resumen de todo el colegio, revisar la auditoría de cambios, configurar los umbrales de las alertas y verificar el código de un certificado. |

### Funcionalidades principales

- 📋 **Asistencia** por curso en pocos toques.
- 📝 **Notas y anotaciones** con edición registrada.
- 📢 **Muro del curso** con confirmación de lectura y comentarios.
- 🤖 **Sali, asistente con IA:** responde sobre notas, asistencia, horario, certificados y uso de la app; rechaza temas ajenos al colegio y tiene un modo básico de respaldo.
- 🚨 **Alertas tempranas** cuando un alumno baja de promedio 4,0 o de 85 % de asistencia (umbrales configurables).
- 🗓️ **Horario** semanal del curso.
- 📄 **Certificados** de alumno regular, notas y asistencia, con código de verificación.
- 🔍 **Auditoría inmutable** de los datos sensibles.
- 📱 **Android y web** con un solo código, letra grande y zonas táctiles amplias.

## 🧰 Tecnologías

| Capa | Tecnología |
| :--- | :--- |
| App móvil y web | [Expo](https://expo.dev/) 57 + React Native 0.86 con Expo Router y TypeScript |
| API | [Node.js](https://nodejs.org/) 20 o superior + [Express](https://expressjs.com/) 5 |
| Autenticación | JWT y contraseñas cifradas con bcrypt, control de acceso por roles (RBAC) |
| Base de datos | PostgreSQL 17 (en desarrollo, PostgreSQL embebido con PGlite) |
| Asistente IA | Google Gemini con arquitectura RAG |
| Contenedores | Docker Compose: base de datos, API y servidor web Caddy |
| Publicación | Túnel HTTPS con ngrok o Cloudflare y APK de Android con EAS Build |
| Integración continua | GitHub Actions: lint, pruebas, revisión de tipos y prueba de humo con Docker |
| Diseño | Diagramas UML de casos de uso, datos, clases, componentes, despliegue y una secuencia por historia de usuario |

## 🏗️ Arquitectura

```text
┌──────────────────────┐   HTTPS + JWT   ┌──────────────────────────┐      ┌─────────────────┐
│  App (Expo / React   │ ──────────────▶ │  API REST                │ ───▶ │  PostgreSQL     │
│  Native) · src/      │ ◀───── JSON ─── │  (Node.js + Express)     │      │  19 tablas      │
│  frontend            │                 │  src/backend             │      └─────────────────┘
└──────────────────────┘                 └──────────────────────────┘
                                                      │
                                                      ▼
                                              Google Gemini (Sali)
                                              recibe datos sin nombres
```

**La seguridad vive en el servidor, no en la app.** Cada solicitud pasa por tres filtros: sesión válida, rol permitido y pertenencia (solo su curso o su pupilo).

| Carpeta del backend | Responsabilidad |
| :--- | :--- |
| `routes/` | Endpoints: autenticación, gestión académica, muro, resumen, alertas, horario, certificados y Sali |
| `middleware/` | Autenticación JWT, control de roles y límite de intentos de inicio de sesión |
| `services/` | Auditoría, alertas, horario y agente IA (Sali) |
| `db/` | Esquema SQL, datos de demostración y datos sintéticos |
| `test/` | Pruebas automatizadas de la API |

## 📁 Estructura del repositorio

```text
SalaAbierta/
├── Fase 1/                     # Definición del proyecto: evidencias grupales e individuales
├── Fase 2/                     # Desarrollo: evidencias grupales, individuales y del proyecto
│   └── Evidencias Proyecto/    # Documentos ágiles, presentación y actas de avance con videos
├── Fase 3/                     # Cierre: presentación de la defensa y evidencias individuales
├── src/
│   ├── frontend/               # App móvil y web (Expo + React Native)
│   │   └── src/                # app/ (pantallas por rol), components/ y lib/ (API y sesión)
│   └── backend/                # API REST (Node.js + Express)
├── maquinasVirtuales/          # Docker Compose, Dockerfiles, Caddyfile y guía de despliegue
├── .github/workflows/          # Integración continua
├── LICENSE
└── README.md                   # Este archivo
```

## 📚 Documentación por fase

### Fase 1: Definición del proyecto

| Documento | Tipo |
| :--- | :--- |
| [Propuesta Capstone SalaAbierta](Fase%201/Evidencias%20Grupales/Propuesta_Capstone_SalaAbierta_V2.docx) | Grupal |
| [Guía Fase 1: Definición Proyecto APT](Fase%201/Evidencias%20Grupales/1.5_Guia_Estudiante_Fase_1_Definicion_Proyecto_APT.docx) | Grupal |
| [Formativa Fase 1](Fase%201/Evidencias%20Grupales/1.4_APT122_FormativaFase1_SalaAbierta.docx) | Grupal |
| [Presentación del proyecto](Fase%201/Evidencias%20Grupales/SalaAbierta_Capstone.pptx) | Grupal |
| [Autoevaluaciones y diarios de reflexión](Fase%201/Evidencias%20Individuales/) | Individual |

### Fase 2: Desarrollo del proyecto

**Evidencias del proyecto (documentación ágil):**

| Documento | Contenido |
| :--- | :--- |
| [Documento 01: Product Vision](Fase%202/Evidencias%20Proyecto/Documento%2001-%20Product%20Vision.docx) | Problema, usuarios y propuesta de valor |
| [Documento 02: Product Backlog](Fase%202/Evidencias%20Proyecto/Documento%2002-%20Product%20Backlog.docx) | Historias de usuario priorizadas |
| [Documento 03: Sprint Backlog](Fase%202/Evidencias%20Proyecto/Documento%2003-%20Sprint%20Backlog.docx) | Qué se desarrolló en cada sprint |
| [Documento 04: Definition of Done](Fase%202/Evidencias%20Proyecto/Documento%2004-%20Definition%20of%20Done.docx) | Criterios para dar una historia por terminada |
| [Documento 05: Documento de Diseño](Fase%202/Evidencias%20Proyecto/Documento%2005%20-%20Documento%20de%20Dise%C3%B1o.docx) | Arquitectura, modelo de datos, diagramas UML y diseño Docker |
| [Documento 06: Plan de Pruebas y Evidencias](Fase%202/Evidencias%20Proyecto/Documento%2006%20-%20Plan%20de%20Pruebas%20y%20Evidencias.docx) | Estrategia de pruebas y resultados |
| [Presentación final Fase 2](Fase%202/Evidencias%20Proyecto/SalaAbierta_Presentacion_Final.pptx) | Presentación de avance |

**Retrospectivas (actas de control de avance firmadas por el docente):**

| Acta | Contenido |
| :--- | :--- |
| [Semana 7](Fase%202/Evidencias%20Proyecto/Acta_De_Avance_Semana_7/) | Acta y videos de evidencia |
| [Semana 9](Fase%202/Evidencias%20Proyecto/Acta_De_Avance_Semana_9/) | Acta y video de evidencia |
| [Semana 11](Fase%202/Evidencias%20Proyecto/Acta_De_Avance_Semana_11/) | Acta y video de evidencia |
| [Semana 13](Fase%202/Evidencias%20Proyecto/Acta_De_Avance_Semana_13/) | Acta y video de evidencia |
| [Semana 15](Fase%202/Evidencias%20Proyecto/Acta_De_Avance_Semana_15/) | Acta de cierre |

**Evidencias grupales e individuales:**

| Documento | Tipo |
| :--- | :--- |
| [Informe de avance Fase 2 (2.4)](Fase%202/Evidencias%20Grupales/2.4_Informe_Avance_Fase2_SalaAbierta.docx) | Grupal |
| [Informe final (2.6)](Fase%202/Evidencias%20Grupales/2.6_Informe_Final_SalaAbierta.docx) | Grupal |
| [Diarios de reflexión y autoevaluaciones Fase 2](Fase%202/Evidencias%20Individuales/) | Individual |

### Fase 3: Cierre

| Documento | Tipo |
| :--- | :--- |
| [Presentación del Proyecto APT (defensa)](Fase%203/Evidencias%20Grupales/SalaAbierta_Presentacion_Proyecto_APT.pptx) | Grupal |
| [Diario de reflexión Fase 3: Fernando Pavez](Fase%203/Evidencias%20Individuales/Pavez_Fernando_3.1_APT122_DiarioReflexionFase3.docx) | Individual |
| [Diario de reflexión Fase 3: Catalina Aguilar](Fase%203/Evidencias%20Individuales/Aguilar_Catalina_3.1_APT122_DiarioReflexionFase3.docx) | Individual |
| [Autoevaluación Fase 3: Fernando Pavez](Fase%203/Evidencias%20Individuales/Pavez_Fernando_3.2_APT122_AutoevaluacionFase3.docx) | Individual |
| [Autoevaluación Fase 3: Catalina Aguilar](Fase%203/Evidencias%20Individuales/Aguilar_Catalina_3.2_APT122_AutoevaluacionFase3.docx) | Individual |

### Documentación técnica

- [Guía de despliegue: Docker, túnel HTTPS, APK y AWS](maquinasVirtuales/DESPLIEGUE.md)
- [Esquema de la base de datos](src/backend/db/schema.sql)
- [Datos sintéticos](src/backend/db/datos-sinteticos.js)

## ⚙️ Instalación y ejecución

### Requisitos previos

- [Git](https://git-scm.com/)
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (en Windows debe estar abierto antes de usar `docker`)
- Solo si trabajas sin Docker: [Node.js](https://nodejs.org/) 20 o superior

### Opción 1: con Docker (recomendada)

```powershell
# 1. Clonar el repositorio
git clone https://github.com/Koryyy1/SalaAbierta.git
cd SalaAbierta\maquinasVirtuales

# 2. Crear el archivo de configuración y completar DB_PASSWORD y JWT_SECRET
copy .env.produccion.example .env

# 3. Levantar base de datos, API y web
docker compose up -d --build

# 4. Revisar que todo esté arriba (api y db deben quedar "healthy")
docker compose ps
```

La app queda en <http://localhost>. Para compartirla por Internet con HTTPS (y usar el APK), se agrega el túnel de ngrok:

```powershell
docker compose --profile ngrok up -d --build
```

Para apagarla: `docker compose --profile ngrok down`. El detalle de variables, túnel, APK y publicación en AWS está en [DESPLIEGUE.md](maquinasVirtuales/DESPLIEGUE.md).

### Opción 2: sin Docker

```bash
# Terminal 1: API en http://localhost:3000
cd src/backend
npm install
npm start

# Terminal 2: app en http://localhost:8081
cd src/frontend
npm install
npm run web
```

- La primera vez, el backend tarda unos segundos en crear la base de datos con los datos de demostración (`src/backend/.data`, no versionada). Borrar esa carpeta reinicia los datos.
- Para usar PostgreSQL real, copiar `src/backend/.env.example` a `src/backend/.env` y completar `DB_*` y `JWT_SECRET`.
- En el celular con Expo Go: desde `src/frontend/`, ejecutar `npm start` y definir `EXPO_PUBLIC_API_URL=http://<IP-de-tu-PC>:3000` (misma red wifi).

### Variables de entorno importantes

| Variable | Para qué sirve |
| :--- | :--- |
| `JWT_SECRET` | Firma de las sesiones (obligatoria en producción) |
| `DB_PASSWORD` y `DB_*` | Conexión a PostgreSQL |
| `GEMINI_API_KEY` | Respuestas completas de Sali (sin ella, Sali responde en modo básico) |
| `NGROK_AUTHTOKEN` y `NGROK_DOMINIO` | Túnel HTTPS con dominio fijo, necesario para el APK |
| `DATOS_SINTETICOS` | Con `0`, no carga el colegio sintético |

## 🧪 Usuarios de demostración

| Rol | Correo | Contraseña |
| :--- | :--- | :--- |
| Profesor | `profesor@salaabierta.cl` | `profesor123` |
| Apoderado (1 pupilo) | `apoderado@salaabierta.cl` | `apoderado123` |
| Apoderado (2 pupilos) | `apoderado2@salaabierta.cl` | `apoderado123` |
| Dirección (Administrador) | `admin@salaabierta.cl` | `admin123` |

### Datos sintéticos

Además de los usuarios de demostración, la base se llena con un **colegio simulado de 1.° a 8.° básico**: 10 cursos, 286 alumnos con sus apoderados, 11 profesores, 60 días hábiles de asistencia, más de 6.400 notas, anotaciones, horarios y anuncios con confirmaciones de lectura.

- Los nombres se generan con una semilla fija ([`datos-sinteticos.js`](src/backend/db/datos-sinteticos.js)): no corresponden a personas reales y siempre son los mismos.
- Los usuarios sintéticos usan correos `nombre.apellido@salaabierta.cl`, por ejemplo `gonzalo.herrera@salaabierta.cl` (profesor jefe de 1.° básico A) o `lorena.espinoza@salaabierta.cl` (apoderada con dos pupilos), con las mismas contraseñas de demostración.

## ✅ Pruebas

```bash
cd src/backend
npm run lint              # revisión de estilo con ESLint
npm test                  # 86 pruebas: unitarias, integración, seguridad y rendimiento
npm run test:rendimiento  # solo las de rendimiento, con el colegio sintético completo
```

GitHub Actions ejecuta en cada push y Pull Request el lint y las pruebas del backend, la revisión de tipos del frontend y una prueba de humo con Docker.

## 🔌 API

La API usa JSON y JWT en las rutas protegidas:

```http
Authorization: Bearer <token>
```

| Ruta | Funcionalidad |
| :--- | :--- |
| `/api/auth` | Inicio de sesión y datos del usuario |
| `/api/cursos`, `/api/alumnos` | Asistencia, notas, anotaciones y alumnos por curso |
| `/api/auditoria` | Registro de auditoría (Dirección) |
| `/api/cursos/:id/anuncios`, `/api/anuncios` | Muro: anuncios, confirmaciones y comentarios |
| `/api/apoderado`, `/api/direccion` | Inicio del apoderado y resumen del colegio |
| `/api/alertas`, `/api/umbrales` | Alertas tempranas y sus umbrales |
| `/api/cursos/:id/horario` | Horario semanal |
| `/api/certificados` | Emisión y verificación de certificados |
| `/api/agente/preguntar` | Sali, asistente con IA |

## 📌 Alcance

**Implementado:**

- **Épica 001: Gestión académica.** Asistencia, notas y anotaciones con auditoría.
- **Épica 002: Muro de comunicación.** Anuncios, confirmación de lectura y comentarios.
- **Épica 003: IA y alertas.** Sali con RAG (HU009) y alertas tempranas (HU010).
- **Complementos:** horario, certificados con verificación y resumen de la dirección.
- **Calidad y despliegue:** 86 pruebas automáticas, integración continua, Docker, túnel HTTPS y APK.

10 de 10 historias de usuario y 37 de 37 puntos de esfuerzo entregados.

**Fuera del alcance:** agendamiento de reuniones, sistema de recompensas y gestión de usuarios por pantalla.

## 🔒 Seguridad y privacidad

- Contraseñas cifradas con bcrypt y sesiones con JWT firmado.
- Cada solicitud pasa por tres filtros: sesión válida, rol permitido y pertenencia al curso o pupilo.
- Límite de 5 intentos fallidos de inicio de sesión cada 15 minutos.
- Cada cambio se guarda junto con su auditoría en una sola transacción, y la auditoría no se puede editar ni borrar.
- Sali nunca accede a la base de datos ni recibe nombres, RUT o correos: el servidor seudonimiza los datos antes de consultar a Gemini.
- El proyecto trabaja solo con datos ficticios, conforme a la Ley 19.628, y está diseñado considerando la Ley 21.719 de protección de datos personales.
- **No subas** archivos `.env` al repositorio (ya están en `.gitignore`).

## 📋 Metodología

El proyecto se desarrolló con **Scrum** en 10 sprints semanales, organizados en 5 fases.

- Cada historia se trabajó en una rama propia y se integró a `main` mediante un Pull Request revisado por el otro integrante y validado por la integración continua.
- Las retrospectivas quedaron registradas en las actas de control de avance de las semanas 7, 9, 11, 13 y 15, firmadas por el docente.

## 👩‍💻 Equipo

| Integrante | Rol |
| :--- | :--- |
| Fernando Pavez | Líder de proyecto · Backend y datos |
| Catalina Aguilar | Arquitecta de software · Frontend móvil |
| Felipe Krauss Benavente | Docente guía |

---

<p align="center">
  Hecho por <strong>Fernando Pavez</strong> y <strong>Catalina Aguilar</strong> · Capstone PTY4614 · DUOC UC · 2026
</p>
