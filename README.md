# ReguSoft – Regulated Platform (Frontend)

Interfaz web en **React + TypeScript + Vite + Material UI (MUI)** y **Axios** para la vista preliminar de gestión de expedientes y requisitos de cumplimiento normativo.

## Requisitos previos

- **Node.js** 20 o superior
- **npm** 10 o superior
- Backend corriendo en `http://localhost:4000/api` (ver `../backend/README.md`)

## Estructura del proyecto

```text
frontend/
├── src/
│   ├── components/            # Componentes UI con Material UI (Header, SummaryCards, RecordForm, RecordFilters, RecordsTable)
│   ├── constants/             # Etiquetas en español para estados, categorías y prioridades
│   ├── hooks/                 # Hooks reutilizables (useRegulatoryRecords, useApiHealth, useDebounce)
│   ├── services/              # Cliente Axios (httpClient) y servicio de expedientes
│   ├── theme/                 # Tema corporativo de Material UI
│   ├── types/                 # Interfaces y tipos TypeScript
│   ├── App.tsx                # Vista principal
│   └── main.tsx               # Punto de entrada con ThemeProvider y CssBaseline
├── .env.example               # Plantilla de variable de entorno para la URL del API
└── vite.config.ts             # Configuración de Vite (puerto 5173)
```

## Variables de entorno (opcional)

Por defecto el frontend apunta a `http://localhost:4000/api`. Si deseas cambiar la URL, crea un archivo `.env` a partir de `.env.example`:

```bash
cp .env.example .env
```

```env
VITE_API_BASE_URL=http://localhost:4000/api
```

## Cómo ejecutar el proyecto

```bash
cd frontend
npm install
npm run dev
```

La aplicación quedará disponible en: `http://localhost:5173`

## Scripts disponibles

```bash
npm run dev        # Levanta el servidor de desarrollo de Vite
npm run build      # Verifica tipos con TypeScript y compila para vista previa
npm run preview    # Previsualiza la compilación generada en dist/
npm run typecheck  # Valida tipos sin compilar
```
