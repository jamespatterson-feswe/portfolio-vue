# James Patterson — Developer Portfolio

A personal developer portfolio built with Vue 3, TypeScript, and Vite. The application showcases my professional background, software engineering experience, and personal projects.

## Tech Stack

- **Vue 3** — Composition API and Single-File Components
- **TypeScript** — Strong typing and maintainable code
- **Vite** — Development server and production build tooling
- **Pinia** — State management
- **Vue Router** — Client-side routing
- **SCSS** — Styling and responsive layouts
- **REST API** — User data integration
- **Vitest** — Unit testing
- **Playwright** — End-to-end testing
- **ESLint / Oxlint** — Code quality and linting
- **Prettier** — Code formatting

## Features

- Responsive layouts for desktop and mobile devices
- Dedicated pages for About, Experience, and Projects
- Reusable Vue components
- Centralized application state with Pinia
- Client-side navigation with Vue Router
- API-driven user information
- Downloadable resume in PDF and DOCX formats
- Project descriptions with links to source repositories

## Project Structure

```text
src/
├── assets/
│   ├── images/
│   ├── resume/
│   └── styles/
│       ├── about/
│       ├── experience/
│       ├── header/
│       ├── main/
│       └── projects/
├── components/
│   ├── header/
│   └── router-links/
├── constants/
│   ├── about/
│   ├── experience/
│   ├── header/
│   ├── projects/
│   └── user/
├── router/
├── services/
│   └── user/
├── stores/
├── types/
│   └── user/
├── views/
│   ├── about/
│   ├── experience/
│   └── projects/
├── App.vue
└── main.ts
```

### Architecture

The application follows a feature-oriented organization that separates presentation, application data, and supporting logic.

- **Assets:** Images, resume documents, and global or feature-specific stylesheets.
- **Components:** Reusable interface components shared across application views.
- **Constants:** Structured content and configuration used throughout the application.
- **Router:** Application routes and navigation configuration.
- **Services:** API communication and external data retrieval.
- **Stores:** Centralized state management using Pinia.
- **Types:** TypeScript interfaces and shared type definitions.
- **Views:** Page-level components for the portfolio's main sections.

## Getting Started

### Prerequisites

- Node.js `^22.18.0` or `>=24.12.0`
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/jamespatterson-feswe/portfolio-vue.git
```

Navigate to the project directory:

```bash
cd portfolio-vue
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Vite will provide a local URL where the application can be accessed.

## Available Scripts

| Command             | Description                                           |
| ------------------- | ----------------------------------------------------- |
| `npm run dev`       | Starts the development server                         |
| `npm run build`     | Type-checks and builds the application for production |
| `npm run preview`   | Previews the production build                         |
| `npm run test:unit` | Runs unit tests with Vitest                           |
| `npm run test:e2e`  | Runs end-to-end tests with Playwright                 |
| `npm run lint`      | Runs the configured linting tools                     |
| `npm run format`    | Formats project files with Prettier                   |

## Testing

The project uses two testing tools:

- **Vitest:** Unit testing for individual application components and logic.
- **Playwright:** End-to-end testing for application workflows and browser behavior.

## Author

**James Patterson**

[GitHub](https://github.com/jamespatterson-feswe)
