---
name: api-smoke-check
description: Сборка и smoke-проверка локального API (apps/api) на живом HTTP-запросе. Используй после изменений в apps/api, main.ts, роутинге или конфигурации NestJS/Fastify.
---
# Smoke-проверка apps/api

Проверяет, что `@workout/shared` и `@workout/api` собираются, сервер реально стартует на Fastify и отвечает на HTTP-запросы.

## Шаги

1. Собери `shared` и `api`:
   `pnpm --filter @workout/shared run build && pnpm --filter @workout/api run build`
2. Запусти скрипт проверки:
   `.cursor/skills/api-smoke-check/scripts/check-health.sh`
   Если порт 3000 занят, убедись, не запущен ли уже `pnpm dev`, или останови мешающий процесс перед проверкой.
3. Если в задаче добавлялись новые эндпоинты, дополнительно проверь их через `curl` с тем же префиксом `/api/...` и убедись, что возвращаются ожидаемые HTTP-статусы и валидный JSON.
4. Сообщи короткий итог: прошла ли сборка, поднялся ли сервер и что вернули проверенные эндпоинты.
