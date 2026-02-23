# Remote Monitor - Frontend Web App

Interfaz web moderna para el sistema distribuido **Remote Process Monitor**. Este frontend permite visualizar, monitorear y administrar procesos en tiempo real de múltiples servidores remotos desde una única consola web centralizada.

Este proyecto forma parte de los requerimientos para la certificación en infraestructura de Red Hat, implementando una arquitectura segura de microservicios (Cliente-Middleware-Agente).

---

## Características Principales

- **Autenticación Segura:** Sistema de login protegido con JWT (JSON Web Tokens).
- **Monitoreo en Tiempo Real:** Actualización constante (Polling) de servidores activos y sus métricas de procesos sin saturar el navegador.
- **Gestión de Procesos:** Visualización del consumo de CPU y RAM, con capacidad de terminar procesos (`kill`) de forma remota.
- **Interfaz Moderna y Responsiva:** Componentes accesibles, minimalistas y funcionales diseñados para entornos de administración de sistemas.

---

## Stack Tecnológico

El proyecto está construido con herramientas modernas del ecosistema React:

- **Framework:** [TanStack Start](https://tanstack.com/start) (Routing basado en archivos y renderizado optimizado).
- **Manejo de Estado y Datos:** [TanStack Query (React Query)](https://tanstack.com/query) para fetching, caché y polling en tiempo real.
- **Peticiones HTTP:** [Axios](https://axios-http.com/) con interceptores para inyección automática de JWT.
- **Estilos y UI:** [Tailwind CSS](https://tailwindcss.com/) + [shadcn/ui](https://ui.shadcn.com/) (Componentes Radix UI accesibles).
- **Iconos:** [Lucide React](https://lucide.dev/).
- **Notificaciones:** [Sonner](https://sonner.emilkowal.ski/).

---

## Estructura del Proyecto

```text
frontend/
├── src/
│   ├── components/
│   │   ├── dashboard/       # Componentes inteligentes de la vista principal
│   │   │   ├── AgentSidebar.tsx
│   │   │   └── ProcessTable.tsx
│   │   └── ui/              # Componentes base de shadcn/ui (botones, inputs, tablas)
│   ├── integrations/        # Helpers generados por TanStack
│   ├── lib/
│   │   ├── api.ts           # Instancia de Axios e Interceptor JWT
│   │   └── utils.ts         # Utilidades generales (ej. tailwind merge)
│   ├── routes/
│   │   ├── __root.tsx       # Root layout, Providers de Query y Sonner
│   │   ├── index.tsx        # Dashboard principal (Ruta protegida)
│   │   └── login.tsx        # Pantalla de autenticación
│   └── types/
│       └── index.ts         # Interfaces TypeScript (Agent, Process)
├── public/                  # Assets estáticos
└── package.json             # Dependencias y scripts
```

---

## Instalación y Configuración Local

### 1. Requisitos Previos

- [Node.js](https://nodejs.org/) (v18 o superior)
- El backend en Go (Middleware y Agentes) debe estar configurado y listo.
- [Caddy](https://caddyserver.com/) instalado en tu máquina local (actuará como proxy inverso para evitar problemas de CORS y manejar certificados TLS locales).

### 2. Iniciar el backend

Seguir las instrucciones del backend para completar este paso.

### 3. Iniciar el Frontend

Clona el repositorio e instala las dependencias:

```bash
cd remote-monitor-front
npm install
```

Levanta el servidor de desarrollo:

```bash
npm run dev
```

### 4. Acceder a la Aplicación

1. Abre tu navegador y ve a `https://localhost` (Gracias a Caddy, estarás usando HTTPS local válido).
2. Inicia sesión con las credenciales por defecto (o las que hayas configurado en tu Middleware de Go):
   - **Usuario:** `admin`
   - **Contraseña:** `redhat2026`

---

## Construcción para Producción

Para compilar la aplicación para entornos de producción (laboratorios Red Hat):

```bash
npm run build
```

Esto generará los archivos estáticos y/o el servidor Node optimizado dentro de la carpeta `.output/` listos para ser servidos detrás de tu proxy.

---

## Seguridad Implementada

- **CORS bypass por Arquitectura:** Al usar Caddy como API Gateway, el frontend y la API comparten el mismo origen (`localhost` / `tu-dominio.com`), eliminando los ataques clásicos de origen cruzado.
- **Manejo de Sesión Segura:** Tokens JWT almacenados en cliente e inyectados dinámicamente mediante interceptores de Axios. En caso de token expirado o inválido, el frontend captura el 401 y expulsa al usuario al login.
- **Acciones Críticas Protegidas:** Los comandos de terminación de procesos requieren confirmación explícita del usuario y mutaciones transaccionales.
