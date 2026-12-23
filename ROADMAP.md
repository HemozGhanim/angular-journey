# 🗺️ Angular Journey — Roadmap

> One small project at a time. Each one takes **1–4 hours** and adds **one new Angular idea** and **one design idea**.
> Difficulty goes up level by level. Every project ships with a README explaining *why* it is built the way it is.

**Legend:** ⏱ time box · 🅰️ Angular concepts · 🏛️ design / architecture focus

---

## 🟢 Level 1: Foundations (1–2h each)
Goal: write modern Angular (standalone, signals, new control flow) without thinking about it.

| # | Project | ⏱ | 🅰️ Angular | 🏛️ Design focus |
|---|---------|---|-----------|-----------------|
| 01 | **Counter Pro** (step, min/max, history) | 1h | standalone components, `signal`, `computed`, event binding | **SRP**: the component shows data, a service holds the logic |
| 02 | **Tip Calculator** | 1h | template forms, built-in pipes (`currency`, `percent`) | Pure functions, easy to test |
| 03 | **Todo List** | 2h | `@for` / `@if`, `input()` / `output()`, `track` | **Smart vs dumb components** |
| 04 | **Unit Converter** | 2h | custom pipes, `model()` | **OCP + Strategy pattern**: add a new unit without editing old code |
| 05 | **Quote of the Day** | 1.5h | `HttpClient`, `httpResource` / `resource()`, DI | Separate the data layer from the UI |
| 06 | **Theme Switcher** | 1.5h | `InjectionToken`, providers, `effect()` | **DIP**: depend on a `StorageService` abstraction, not `localStorage` |
| 07 | **Mini Portfolio** (multi-page) | 2h | router, lazy `loadComponent`, route params, `withComponentInputBinding` | Organizing features by route |

## 🔵 Level 2: Thinking the Angular Way (2–3h each)
Goal: reactive thinking, reusable building blocks, testing.

| # | Project | ⏱ | 🅰️ Angular | 🏛️ Design focus |
|---|---------|---|-----------|-----------------|
| 08 | **Signup Form** | 2h | reactive / signal forms, custom + async validators | Reusable validators (**SRP**) |
| 09 | **Movie Search** | 2h | RxJS `debounceTime`, `switchMap`, `toSignal` | Cancelling requests, avoiding race conditions |
| 10 | **Mini Kanban** | 3h | CDK drag & drop, signal-based state service | One source of truth for state |
| 11 | **Notes App + Fake Auth** | 3h | guards, resolvers, HTTP interceptors | Cross-cutting concerns (auth, logging) kept out of components |
| 12 | **Reusable UI Kit** | 3h | content projection, `ng-template`, directives, `host` bindings | **ISP**: small, focused component APIs |
| 13 | **Expense Tracker** | 3h | signal store pattern, derived state | **Facade pattern** |
| 14 | **Testing Day** | 2h | unit tests (Vitest), component harnesses | Testable design: DI makes mocking easy |

## 🟣 Level 3: Architecture (3–4h each)
Goal: structure apps that can grow to 50+ features without becoming a mess.

| # | Project | ⏱ | 🅰️ Angular | 🏛️ Design focus |
|---|---------|---|-----------|-----------------|
| 15 | **Product Catalog** | 3h | feature folders, lazy routes | **core / shared / features** layering + lint boundaries |
| 16 | **Swappable Data Source** | 3h | abstract class providers, `useClass` / `useFactory` | **Repository + Adapter**, **LSP**: mock API ↔ real API with no UI change |
| 17 | **Global Error & Loading** | 3h | `ErrorHandler`, interceptors, toast service | Centralized error strategy |
| 18 | **Runtime Config + i18n** | 3h | `provideAppInitializer`, environment config | Config-driven apps |
| 19 | **Widget Dashboard** | 4h | dynamic components, `NgComponentOutlet` | **Plugin registry (OCP)** |
| 20 | **Performance Lab** | 3h | zoneless, `OnPush`, `@defer`, virtual scroll | Measure first, optimize after |
| 21 | **State Management Showdown** | 4h | NgRx SignalStore vs plain services | Choosing the right tool (trade-offs) |

## 🔴 Level 4: System Design (3–4h each, can split across 2 days)
Goal: frontend system design, the kind of thing asked in senior interviews.

| # | Project | ⏱ | 🅰️ Angular | 🏛️ Design focus |
|---|---------|---|-----------|-----------------|
| 22 | **RBAC Admin Panel** | 4h | structural directive `*hasPermission`, config-driven menu | Authorization architecture |
| 23 | **JSON Form Builder** | 4h | dynamic forms from a schema | Extensibility through config |
| 24 | **Realtime Chat** (mock WebSocket) | 4h | RxJS `webSocket`, optimistic updates | Event-driven UI, reconnection strategy |
| 25 | **Offline-first Todo** | 4h | PWA / service worker, IndexedDB | Sync queue, conflict handling |
| 26 | **SSR Blog** | 3h | SSR, hydration, incremental hydration | SEO + rendering strategy |
| 27 | **Design System Library** | 4h | Angular library, tokens, theming | Shared libraries in a monorepo |
| 28 | **🏆 Capstone** | 2×4h | everything | Write a full design doc first, then build it |

---

## 📅 Daily rhythm (keeps GitHub green *for real*)
1. **Plan (10 min):** open the project README and write the goal plus the design decision you'll apply.
2. **Build (1–3h):** make small commits with meaningful messages, one feature step per commit.
   `feat(03-todo): add smart TodoPage container`
3. **Reflect (10 min):** fill in the "What I learned" section of the project's README.
4. A big project can span 2 days. Each day still ends with working, committed code.

## ✅ Definition of Done (every project)
- [ ] Runs with no console errors
- [ ] README filled in (goal, concepts, design decisions, what I learned)
- [ ] At least one design principle applied *and explained*
- [ ] Code formatted, no `any` unless you can justify it
- [ ] Level 2 and up: at least one meaningful test
