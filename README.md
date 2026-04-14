# UniSchedule — Frontend PWA

PWA-приложение для студентов вуза. Управление расписанием экзаменационных сессий, парами, предметами, преподавателями и совместными заметками в рамках студенческой группы.

## Технологии

- React 18, TypeScript 5, Vite 6
- Tailwind CSS 4, Lucide React
- React Router 7, TanStack Query 5, Zustand 5
- React Hook Form + Zod
- MSW 2 (моки API), Dexie.js (IndexedDB)
- Vitest 2 + Testing Library, Playwright
- vite-plugin-pwa (Workbox)

## Быстрый старт

```bash
npm install --legacy-peer-deps
npm run dev
```

Приложение доступно на http://localhost:5173

## Тестовые аккаунты

| Роль     | Логин    | Пароль    |
| -------- | -------- | --------- |
| Админ    | admin    | admin123  |
| Студент  | ivanov   | test123   |
| Студент  | petrova  | test123   |
| Студент  | sidorov  | test123   |
| Студент  | kozlova  | test123   |

## Скрипты

```bash
npm run dev           # Dev-сервер (localhost:5173)
npm run build         # Продакшн-сборка в dist/
npm run preview       # Предпросмотр продакшн-сборки
npm run lint          # ESLint
npm run typecheck     # tsc --noEmit
npm test              # Vitest watch mode
npm run test:run      # Один прогон тестов
npm run test:coverage # С отчётом покрытия
npm run test:e2e      # Playwright E2E
```

## Docker

```bash
docker build -t unischedule .
docker-compose up -d
```

Приложение доступно на http://localhost:8080

## Структура проекта

```
src/
├── api/          # API-клиент и типизированные эндпоинты
├── components/   # Общие UI-компоненты
├── features/     # Доменные модули (auth, sessions, classes, notes, subjects, teachers, group, admin)
├── hooks/        # Глобальные хуки
├── stores/       # Zustand-сторы (auth, ui)
├── mocks/        # MSW-обработчики и мок-данные
├── lib/          # Утилиты, валидаторы, константы
├── routes/       # Конфигурация маршрутов
└── test/         # Инфраструктура тестов
```
