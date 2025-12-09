# Sistema Universitario - API REST con NestJS

Sistema de gestión universitaria con autenticación JWT y arquitectura de tres bases de datos PostgreSQL separadas usando Prisma 7.

## 📋 Tabla de Contenidos

- [Descripción](#descripción)
- [Arquitectura de Bases de Datos](#arquitectura-de-bases-de-datos)
- [Tecnologías](#tecnologías)
- [Instalación](#instalación)
- [Configuración](#configuración)
- [Ejecutar el Proyecto](#ejecutar-el-proyecto)
- [Documentación API (Swagger)](#documentación-api-swagger)
- [Pruebas en Postman](#pruebas-en-postman)
- [Estructura del Proyecto](#estructura-del-proyecto)

---

## 📖 Descripción

API REST para gestión universitaria que permite:
- ✅ Registro y autenticación de usuarios (estudiantes y profesores)
- ✅ Gestión de perfiles de estudiantes y profesores
- ✅ Administración de carreras, especialidades, ciclos y materias
- ✅ Inscripción de estudiantes en materias
- ✅ Gestión de calificaciones y estados de inscripción
- ✅ Asignación de materias a profesores

---

## 🗄️ Arquitectura de Bases de Datos

El sistema utiliza **3 bases de datos PostgreSQL separadas** para mejor organización y escalabilidad:

### 1️⃣ **Base de Datos USERS** (`DATABASE_URL_USERS`)
**Propósito:** Gestión de autenticación y usuarios

**Tablas:**
- `Role` - Roles del sistema (ADMIN, TEACHER, STUDENT)
- `User` - Datos de usuarios (email, password, nombre, teléfono, edad)
- `UserSync` - Sincronización entre bases de datos

**Responsabilidades:**
- Autenticación de usuarios
- Almacenamiento seguro de contraseñas (bcrypt)
- Gestión de roles y permisos

### 2️⃣ **Base de Datos ACADEMIC** (`DATABASE_URL_ACADEMIC`)
**Propósito:** Información académica institucional

**Tablas:**
- `Cycle` - Ciclos académicos (semestres)
- `Speciality` - Especialidades disponibles
- `Career` - Carreras universitarias
- `Subject` - Materias/asignaturas

**Responsabilidades:**
- Catálogo de carreras y especialidades
- Definición de materias y ciclos
- Estructura académica de la universidad

### 3️⃣ **Base de Datos PROFILES** (`DATABASE_URL_PROFILES`)
**Propósito:** Perfiles de usuarios y relaciones académicas

**Tablas:**
- `UserReference` - Referencias a usuarios de la BD Users
- `SpecialityReference` - Referencias a especialidades
- `CareerReference` - Referencias a carreras
- `SubjectReference` - Referencias a materias
- `TeacherProfile` - Perfiles de profesores
- `StudentProfile` - Perfiles de estudiantes
- `SubjectAssignment` - Asignación de materias a profesores
- `StudentSubject` - Inscripciones y calificaciones de estudiantes

**Responsabilidades:**
- Perfiles detallados de estudiantes y profesores
- Inscripciones de estudiantes en materias
- Calificaciones y estados de aprobación
- Asignación de materias a profesores

**Flujo de Sincronización:**
```
Users DB → Profiles DB
  ↓           ↓
User → UserReference → StudentProfile/TeacherProfile

Academic DB → Profiles DB
  ↓              ↓
Career → CareerReference → StudentProfile
Subject → SubjectReference → StudentSubject
```

---

## 🛠️ Tecnologías

- **Framework:** NestJS 11
- **Base de Datos:** PostgreSQL (3 instancias)
- **ORM:** Prisma 7 con adaptador PG
- **Autenticación:** JWT (JSON Web Tokens)
- **Validación:** class-validator, class-transformer
- **Documentación:** Swagger/OpenAPI
- **Seguridad:** bcryptjs para hashing de contraseñas

---

## 📦 Instalación

### Prerrequisitos
- Node.js 18+ 
- npm o yarn
- PostgreSQL 14+ (3 bases de datos)

### Pasos

1. **Clonar el repositorio**
```bash
git clone <url-del-repo>
cd sistema_uni
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Configurar variables de entorno**
```bash
# Copiar el archivo de ejemplo
cp .env.example .env

# Editar .env con tus credenciales de base de datos
```

---

## ⚙️ Configuración

### Archivo `.env`

```env
# Base de Datos - Users
DATABASE_URL_USERS="postgresql://user:password@host:5432/db_users"

# Base de Datos - Academic
DATABASE_URL_ACADEMIC="postgresql://user:password@host:5432/db_academic"

# Base de Datos - Profiles
DATABASE_URL_PROFILES="postgresql://user:password@host:5432/db_profiles"

# JWT
JWT_SECRET="tu-clave-secreta-super-segura"
JWT_EXPIRATION="2d"

# Servidor
PORT=3000
NODE_ENV=development
```

### Generar Clientes de Prisma

```bash
npm run prisma:generate
```

### Crear/Actualizar Esquemas en BD

```bash
# Sincroniza los esquemas con las bases de datos
npm run db:push:all
```

---

## 🚀 Ejecutar el Proyecto

### Modo Desarrollo
```bash
npm run start:dev
```

### Modo Producción
```bash
npm run build
npm run start:prod
```

El servidor estará disponible en: **http://localhost:3000**

---

## 📚 Documentación API (Swagger)

Una vez iniciado el servidor, accede a la documentación interactiva:

**URL:** http://localhost:3000/api

Swagger te permite:
- Ver todos los endpoints disponibles
- Probar las peticiones directamente
- Ver los esquemas de datos (DTOs)
- Autenticarte con JWT

---

## 🧪 Pruebas en Postman

### 1. Configuración Inicial

Crea una nueva colección en Postman llamada "Sistema Universitario"

**Variables de entorno:**
- `base_url`: `http://localhost:3000`
- `access_token`: (se llenará automáticamente después del login)

---

### 2. Autenticación (Auth)

#### 📝 Registrar Estudiante

```http
POST {{base_url}}/auth/register/student
Content-Type: application/json

{
  "name": "Juan Pérez",
  "email": "juan.perez@estudiante.com",
  "password": "Password123!",
  "phone": "0987654321",
  "age": 20,
  "careerId": 1,
  "currentCicle": 1
}
```

**Respuesta esperada:**
```json
{
  "message": "Student registered successfully",
  "user": {
    "id": 1,
    "name": "Juan Pérez",
    "email": "juan.perez@estudiante.com",
    "phone": "0987654321",
    "age": 20,
    "roleId": 3,
    "status": "active"
  }
}
```

#### 📝 Registrar Profesor

```http
POST {{base_url}}/auth/register/teacher
Content-Type: application/json

{
  "name": "María García",
  "email": "maria.garcia@profesor.com",
  "password": "Password123!",
  "phone": "0987654322",
  "age": 35,
  "specialityId": 1,
  "careerId": 1
}
```

#### 🔐 Login (Obtener Token JWT)

```http
POST {{base_url}}/auth/login
Content-Type: application/json

{
  "email": "juan.perez@estudiante.com",
  "password": "Password123!"
}
```

**Respuesta esperada:**
```json
{
  "userId": 1,
  "email": "juan.perez@estudiante.com",
  "name": "Juan Pérez",
  "roleName": "STUDENT",
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**⚠️ IMPORTANTE:** Copia el `accessToken` y guárdalo en la variable de entorno de Postman.

#### 🔑 Configurar Token en Postman

Para todas las peticiones siguientes:

1. Ve a la pestaña **Authorization**
2. Selecciona **Type:** `Bearer Token`
3. Pega el token en el campo **Token:** `{{access_token}}`

O usa el header manual:
```
Authorization: Bearer {{access_token}}
```

---

### 3. Gestión de Estudiantes

#### 📋 Listar Estudiantes (con paginación)

```http
GET {{base_url}}/students?page=1&limit=10
Authorization: Bearer {{access_token}}
```

#### 🔍 Ver Estudiante por ID

```http
GET {{base_url}}/students/1
Authorization: Bearer {{access_token}}
```

**Respuesta incluye:**
- Datos del usuario
- Carrera inscrita
- Materias inscritas con calificaciones

#### ✏️ Actualizar Ciclo del Estudiante

```http
PATCH {{base_url}}/students/1
Authorization: Bearer {{access_token}}
Content-Type: application/json

{
  "currentCicle": 2
}
```

#### 🗑️ Eliminar Estudiante

```http
DELETE {{base_url}}/students/1
Authorization: Bearer {{access_token}}
```

---

### 4. Gestión de Profesores

#### 📋 Listar Profesores

```http
GET {{base_url}}/teachers?page=1&limit=10
Authorization: Bearer {{access_token}}
```

#### 🔍 Ver Profesor por ID

```http
GET {{base_url}}/teachers/1
Authorization: Bearer {{access_token}}
```

#### ✏️ Actualizar Profesor

```http
PATCH {{base_url}}/teachers/1
Authorization: Bearer {{access_token}}
Content-Type: application/json

{
  "specialityId": 2,
  "careerId": 1
}
```

#### ➕ Asignar Materia a Profesor

```http
POST {{base_url}}/teachers/1/subjects
Authorization: Bearer {{access_token}}
Content-Type: application/json

{
  "subjectId": 1
}
```

#### ➖ Remover Asignación de Materia

```http
DELETE {{base_url}}/teachers/1/subjects/1
Authorization: Bearer {{access_token}}
```

---

### 5. Inscripciones de Estudiantes (StudentSubject)

#### ➕ Inscribir Estudiante en Materia

```http
POST {{base_url}}/student-subjects
Authorization: Bearer {{access_token}}
Content-Type: application/json

{
  "studentProfileId": 1,
  "subjectId": 1
}
```

#### 📋 Ver Materias de un Estudiante

```http
GET {{base_url}}/student-subjects/student/1
Authorization: Bearer {{access_token}}
```

#### 📝 Actualizar Calificación

```http
PATCH {{base_url}}/student-subjects/1/grade
Authorization: Bearer {{access_token}}
Content-Type: application/json

{
  "grade": 85.5
}
```

**Validación:** La calificación debe estar entre 0 y 100, con máximo 2 decimales.

#### 📊 Actualizar Estado de Inscripción

```http
PATCH {{base_url}}/student-subjects/1/status
Authorization: Bearer {{access_token}}
Content-Type: application/json

{
  "status": "passed"
}
```

**Estados válidos:**
- `enrolled` - Inscrito (cursando)
- `passed` - Aprobado
- `failed` - Reprobado
- `withdrawn` - Retirado

---

### 6. Módulos Académicos

#### Carreras (Careers)

```http
# Listar carreras
GET {{base_url}}/careers
Authorization: Bearer {{access_token}}

# Crear carrera
POST {{base_url}}/careers
Authorization: Bearer {{access_token}}
Content-Type: application/json

{
  "name": "Ingeniería en Sistemas",
  "description": "Carrera de tecnología",
  "duration": 8
}

# Ver carrera
GET {{base_url}}/careers/1
Authorization: Bearer {{access_token}}

# Actualizar carrera
PATCH {{base_url}}/careers/1
Authorization: Bearer {{access_token}}
Content-Type: application/json

{
  "name": "Ingeniería en Software"
}

# Eliminar carrera
DELETE {{base_url}}/careers/1
Authorization: Bearer {{access_token}}
```

#### Especialidades (Specialities)

```http
# Listar especialidades
GET {{base_url}}/specialities
Authorization: Bearer {{access_token}}

# Crear especialidad
POST {{base_url}}/specialities
Authorization: Bearer {{access_token}}
Content-Type: application/json

{
  "name": "Desarrollo Web",
  "description": "Especialización en tecnologías web"
}
```

#### Ciclos (Cycles)

```http
# Listar ciclos
GET {{base_url}}/cycles
Authorization: Bearer {{access_token}}

# Crear ciclo
POST {{base_url}}/cycles
Authorization: Bearer {{access_token}}
Content-Type: application/json

{
  "name": "Primer Semestre",
  "order": 1
}
```

#### Materias (Subjects)

```http
# Listar materias
GET {{base_url}}/subjects
Authorization: Bearer {{access_token}}

# Crear materia
POST {{base_url}}/subjects
Authorization: Bearer {{access_token}}
Content-Type: application/json

{
  "name": "Programación I",
  "code": "PROG101",
  "credits": 4,
  "cycleId": 1,
  "careerId": 1
}
```

---

## 🔄 Flujo Completo de Prueba

### Paso 1: Preparar Datos Académicos

1. Crear un Ciclo
2. Crear una Especialidad
3. Crear una Carrera
4. Crear Materias asociadas a la Carrera y Ciclo

### Paso 2: Registrar Usuarios

1. Registrar un Profesor (con specialityId y careerId válidos)
2. Registrar un Estudiante (con careerId y currentCicle válidos)

### Paso 3: Login

1. Hacer login con el estudiante → Guardar `access_token`
2. Hacer login con el profesor → Guardar `access_token`

### Paso 4: Asignar Materias

1. Asignar una materia al profesor

### Paso 5: Inscripciones

1. Inscribir al estudiante en una materia
2. Actualizar la calificación del estudiante
3. Cambiar el estado a "passed" o "failed"

### Paso 6: Consultas

1. Ver perfil del estudiante (incluye materias inscritas)
2. Ver perfil del profesor (incluye materias asignadas)
3. Listar todas las inscripciones de un estudiante

---

## 📁 Estructura del Proyecto

```
sistema_uni/
├── prisma/
│   ├── schema-users.prisma      # Esquema BD Users
│   ├── schema-academic.prisma   # Esquema BD Academic
│   └── schema-profiles.prisma   # Esquema BD Profiles
├── src/
│   ├── auth/                    # Autenticación JWT
│   │   ├── decorators/          # Decorators personalizados
│   │   ├── dto/                 # DTOs de auth
│   │   ├── guards/              # Guards de autorización
│   │   └── strategies/          # JWT Strategy
│   ├── student/                 # Módulo de estudiantes
│   ├── teacher/                 # Módulo de profesores
│   ├── studentsubject/          # Inscripciones y calificaciones
│   ├── career/                  # Módulo de carreras
│   ├── speciality/              # Módulo de especialidades
│   ├── cycle/                   # Módulo de ciclos
│   ├── subject/                 # Módulo de materias
│   ├── prisma/                  # Servicios de Prisma
│   ├── pagination/              # DTO de paginación
│   ├── app.module.ts            # Módulo raíz
│   └── main.ts                  # Punto de entrada
├── .env                         # Variables de entorno
├── .env.example                 # Ejemplo de configuración
└── package.json                 # Dependencias
```

---

## 🔐 Seguridad

- ✅ Contraseñas hasheadas con bcryptjs (salt rounds: 10)
- ✅ JWT con expiración configurable (default: 2 días)
- ✅ Validación de datos con class-validator
- ✅ Guards de autenticación en todos los endpoints protegidos
- ✅ Guards de autorización por roles (ADMIN, TEACHER, STUDENT)

---

## 📝 Notas Importantes

1. **Orden de Creación:** Primero crea los datos académicos (carreras, especialidades, ciclos, materias) antes de registrar usuarios.

2. **IDs Válidos:** Al registrar estudiantes y profesores, asegúrate de usar IDs válidos de carreras y especialidades que existan en la BD Academic.

3. **Token JWT:** El token expira según `JWT_EXPIRATION` en `.env`. Si expira, debes hacer login nuevamente.

4. **Paginación:** Todos los endpoints de listado soportan `?page=1&limit=10` (opcional).

5. **Sincronización:** Cuando se crea un usuario en la BD Users, automáticamente se crea una referencia en la BD Profiles.

---

## 🐛 Troubleshooting

### Error: "Token not valid"
- Verifica que el token esté en el header `Authorization: Bearer <token>`
- Verifica que el token no haya expirado
- Haz login nuevamente para obtener un token nuevo

### Error: "Invalid student or subject ID"
- Verifica que los IDs existan en la base de datos
- Usa los endpoints GET para ver los IDs disponibles

### Error: "Student already enrolled in this subject"
- Un estudiante no puede inscribirse dos veces en la misma materia
- Verifica las inscripciones existentes primero

---

## 📞 Soporte

Para más información, consulta:
- **Swagger:** http://localhost:3000/api
- **Documentación de Prisma:** https://www.prisma.io/docs
- **Documentación de NestJS:** https://docs.nestjs.com

---

## 📄 Licencia

Este proyecto es privado y de uso educativo.

---

**¡Listo para usar! 🚀**
