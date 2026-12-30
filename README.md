# ToDoTask

## Сборка Docker-образов

Команды выполняются из корня проекта. Для запуска нужны Docker и Docker Compose.

```powershell
docker build -t todotask-backend:latest ./backend
docker build -t todotask-frontend:latest ./frontend
```

Backend работает на ASP.NET Core, а frontend собирается с Vite и раздаётся через Nginx. `compose.yaml` запускает готовые образы с указанными выше тегами. После изменения кода пересоберите соответствующий образ и выполните `docker compose up -d`.

## Управление Docker Compose

| Команда | Действие |
| --- | --- |
| `docker compose up -d` | Запустить сервисы в фоне или обновить контейнеры после пересборки образов. |
| `docker compose ps -a` | Показать состояние контейнеров и опубликованные порты. |
| `docker compose logs -f --tail=100` | Смотреть последние записи и новые сообщения обоих сервисов. |
| `docker compose logs -f backend` | Смотреть логи backend. Для frontend подставьте `frontend`. |
| `docker compose restart backend` | Перезапустить backend в текущем контейнере. |
| `docker compose stop` | Остановить контейнеры. |
| `docker compose start` | Запустить ранее остановленные контейнеры. |
| `docker compose down` | Удалить контейнеры и сеть, сохранив том с данными. |
| `docker compose config` | Показать итоговую конфигурацию Compose. |

После запуска откройте [frontend](http://localhost:5858) или [Swagger backend](http://localhost:4545/swagger/). Запросы frontend к `/api/` идут через Nginx.

SQLite хранится в именованном томе `backend-data`. Команда `docker compose down -v` удаляет этот том вместе с базой.
