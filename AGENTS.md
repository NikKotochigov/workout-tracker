# workout-tracker

Монорепозиторий на `pnpm` (`pnpm@10.34.9`) для трекера спортивных тренировок и прогресса.

## Структура

- `apps/api` (`@workout/api`) — бэкенд на NestJS 11 поверх `@nestjs/platform-fastify`, TypeScript, Vitest + `@nestjs/testing`.
- `apps/web` (`@workout/web`) — фронтенд на React 19, Vite 7, TanStack Query 5, TypeScript, Vitest.
- `packages/shared` (`@workout/shared`) — общие zod-схемы и типы, собирается через `tsup`.

## Команды

- `pnpm dev` — запуск всех пакетов в dev-режиме.
- `pnpm build` — сборка `shared`, затем `web` и `api`.
- `pnpm lint` — ESLint во всех пакетах (везде `--max-warnings=0`).
- `pnpm test` — Vitest во всех пакетах.
- `pnpm format` — Prettier.
- Тайпчек:
  - `pnpm --filter @workout/shared exec tsc -p tsconfig.json --noEmit`
  - `pnpm --filter @workout/api exec tsc -p tsconfig.json --noEmit`
  - `pnpm --filter @workout/web exec tsc -p tsconfig.json --noEmit`

## Общие правила

- Сначала меняем контракты в `packages/shared`, потом обновляем `apps/api` и `apps/web`. Если поменяли `packages/shared`, пересобираем его (`pnpm --filter @workout/shared run build`), чтобы `api` и `web` видели свежие типы.
- Избегаем `any` и отключения правил ESLint. Код должен проходить `pnpm lint` с нулём предупреждений.
- Не коммитим секреты, `.env` и локальные ключи.

## Субагенты (`.cursor/agents/`)

- `verifier` — независимая проверка готовой задачи (lint, typecheck, test, сверка `git diff` с задачей). Зови после реализации фичи или фикса.
- `nest-reviewer` — ревью изменений в `apps/api`.
- `react-reviewer` — ревью изменений в `apps/web`.
- `test-writer` — дописывает недостающие тесты на Vitest, не трогая продакшен-код.
