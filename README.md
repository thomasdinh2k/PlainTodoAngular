# PlainToDo (Angular)

The Angular 22 version of [PlainToDo](../PlainToDo), the vanilla HTML/CSS/JS task board.
Same look and behaviour, rebuilt with standalone components, signals and Signal Forms.

<img width="718" alt="UI reference" src="docs/UI-reference.png" />

## Commands

| Command                     | What it does                                      |
| --------------------------- | ------------------------------------------------- |
| `npm start`                 | Dev server at http://localhost:4200 (live reload) |
| `npm run build`             | Production build into `dist/`                     |
| `npm test`                  | Unit tests with Vitest (watch mode)               |
| `npx ng test --watch=false` | Run the unit tests once                           |

## How the vanilla files map to Angular

| Vanilla (`PlainToDo/`)                        | Angular (`src/`)                                                                          |
| --------------------------------------------- | ----------------------------------------------------------------------------------------- |
| `js/config/constants.js`                      | `app/tasks/task.model.ts` (constants + TypeScript types)                                  |
| `js/tasks/internal/task-actions.js`           | `app/tasks/task-actions.ts` (same pure functions)                                         |
| `js/tasks/internal/task-selectors.js`         | `app/tasks/task-selectors.ts`                                                             |
| `js/tasks/internal/task-validation.js`        | `app/tasks/task-validation.ts`                                                            |
| `js/tasks/internal/task-store.js` (observer)  | `app/tasks/task-store.ts`: a service holding a `signal`, with `computed` stats and counts |
| `js/storage/local-storage.js`                 | `app/tasks/task-storage.ts` (injectable service)                                          |
| `mock/tasks.js`                               | `app/tasks/mock-tasks.ts`                                                                 |
| `js/main.js` (wiring)                         | `app/app.ts` + `app/app.html`                                                             |
| `js/ui/internal/categories.js`                | `app/components/category-nav/`                                                            |
| `js/ui/internal/clock.js`                     | `app/components/today-header/` (uses Angular's `date` pipe)                               |
| `js/ui/internal/stats.js`                     | `app/components/task-stats/`                                                              |
| `js/ui/internal/form.js`                      | `app/components/add-task-form/` (Signal Forms)                                            |
| `js/ui/internal/task-list.js` + `<template>`  | `app/components/task-list/` + `app/components/task-item/`                                 |
| `js/ui/internal/icons.js`                     | `app/shared/icon/icon.ts` (`<app-icon name="…">`)                                         |
| `js/ui/internal/dom.js`, `utils/*.js`         | Not needed: templates, `date` and `titlecase` pipes replace them                          |
| `css/reset.css`, `variables.css`, `theme.css` | `styles/` (global, imported by `styles.css`)                                              |
| `css/style.css`                               | Split into each component's own `.css` file                                               |

## Notes

- Tasks are saved to `localStorage` under the same key as the vanilla app (`plaintodo.tasks`).
- Click the clock while the list is empty to load 50 demo tasks.
- The category sidebar shows counts only; filtering is not implemented (same as the vanilla app).
- Wrapper components use `:host { display: contents }`, so the rendered DOM keeps the same
  semantic structure (`aside`, `main`, `nav`, `dl`, `form`, `section`, `ul > li`) as the original.
