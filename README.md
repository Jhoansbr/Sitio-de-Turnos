# Agenda Turnos

Sistema de gestión de turnos y citas para negocios de servicios (peluquerías, consultorios, talleres, etc.)

## Stack

- **Backend**: Node.js + Express + Prisma + PostgreSQL (Neon)
- **Frontend**: React + TypeScript + Vite

## Estructura del proyecto

```
agenda-turnos/
├── backend/     → API REST
└── frontend/    → Interfaz web
```

## Cómo correrlo en local

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env
```

Edita `.env` y pega tu `DATABASE_URL` de Neon.

Luego corre las migraciones (esto crea las tablas en tu base de datos):

```bash
npm run prisma:migrate
```

Te va a pedir un nombre para la migración, puedes poner algo como `init`.

Finalmente, levanta el servidor:

```bash
npm run dev
```

Debería decir: `Servidor corriendo en http://localhost:3001`

### 2. Frontend

En otra terminal:

```bash
cd frontend
npm install
npm run dev
```

Abre `http://localhost:5173` en tu navegador. Si todo está bien conectado, deberías ver el mensaje "API funcionando correctamente".

## Estado del proyecto

- [x] Setup del proyecto
- [x] Modelo de datos
- [ ] Auth - registro y login del negocio
- [ ] CRUD de servicios
- [ ] CRUD de clientes
- [ ] Lógica de disponibilidad
- [ ] Crear, editar y cancelar citas
- [ ] Vista de calendario
- [ ] Dashboard simple
- [ ] Página pública de auto-agendamiento
- [ ] Email de confirmación
- [ ] Email de recordatorio
- [ ] Personalización básica
- [ ] Deploy a producción
- [ ] Datos de demo
- [ ] Pruebas generales y bugs
