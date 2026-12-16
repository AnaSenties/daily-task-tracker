# Daily Task Tracker

A responsive task management app built with Angular 17+ and Angular Material, focused on Clean Architecture, modern Angular features (Signals, Standalone Components), and a polished UX.

## Features

- **Authentication:** Simulated JWT login with functional route guards.
- **CRUD Tasks:** Create, read, update (toggle status), and delete tasks.
- **Reactive State:** Angular `Signals` and `Computed Signals` for state management.
- **Responsive Layout:** CSS Grid 3-column dashboard that stacks on mobile.
- **Custom Theming:** Two Material 3 color palettes with a live theme switcher.
- **Unit Testing:** Service tests with Jasmine and Karma.
- **DevOps:** Multi-stage Docker build and GitHub Actions CI pipeline.

## Tech Stack

- Angular (Standalone Components, lazy loading)
- TypeScript
- Angular Material (Theming, Design Tokens)
- SCSS (Sass)
- Jasmine & Karma
- Docker
- GitHub Actions (CI)

## Architecture

The project follows a modular structure inspired by Clean Architecture:

- `core/` — guards, models, and global services (`AuthService`).
- `data/` — data services (`TaskService`).
- `presentation/` — UI components (`LoginComponent`, `DashboardComponent`).

## Getting Started

```bash
npm install
ng serve
```

Open `http://localhost:4200`.

## Running Tests

```bash
ng test
```

## Docker

```bash
docker build -t task-manager-app .
docker run -d -p 8080:80 task-manager-app
```

Open `http://localhost:8080`.

## Author

**Ana Senties**
- LinkedIn: https://linkedin.com/in/ana-senties-bb8753146
- GitHub: https://github.com/anassenties
