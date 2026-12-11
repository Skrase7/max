# Локальная база данных и backend

## Что установить

- Node.js 24+
- pnpm 11.25+
- Docker Desktop

Запусти Docker Desktop перед работой. Команды ниже вводятся в PowerShell из корня репозитория `max`. Отдельно разбираться в Docker не нужно.

## Установка и настройки

Установи зависимости:

```powershell
pnpm i
```

Создай корневой `.env` и `apps/backend/.env` по образцу `.env.example`. Если файлы уже есть, не перезаписывай их. Для локальной базы в обоих файлах должно быть:

```dotenv
DATABASE_URL="postgresql://user:password@localhost:5432/app"
PORT=5005
```

Prisma берёт настройки из корневого `.env`, backend — из `apps/backend/.env`.

## Запуск PostgreSQL и подготовка базы

Из корня репозитория:

```powershell
docker compose up -d
docker compose ps
```

Compose запускает PostgreSQL на порту `5432` и создаёт базу `app`. Чтобы применить миграции и создать Prisma Client:

```powershell
cd packages/database
pnpm db:migrate
pnpm db:generate
pnpm db:seed
```

В проекте две миграции:

- `20261204122507_init` — создаёт таблицу задач.
- `20261204125350_add_users_roles` — добавляет таблицы `users` и `roles`, а также связи автора и исполнителя задачи с пользователями.

`roles`: UUID `id`, уникальное `name`. `users`: UUID `id`, `name`, уникальный `login`, bcrypt-хеш в поле `password`, необязательная дата `birthdate` и обязательный `roleId` со ссылкой на роль. У пользователя одна роль; одна роль может быть назначена нескольким пользователям. В `Task` поля `authorId` и `assigneeId` ссылаются на пользователей и могут быть пустыми. При удалении пользователя эти ссылки обнуляются.

Seed создаёт роли «Владелец», «Администратор» и «Участник» и по одному dev-пользователю на роль. Тестовые логины и пароли: `owner / owner-dev-only`, `admin / admin-dev-only`, `member / member-dev-only`. Пароли хранятся как bcrypt-хеши. Seed также создаёт три задачи, только если таблица задач пустая. Повторный запуск создаёт недостающие роли и пользователей без дубликатов, а данные seed-пользователей и их bcrypt-хеши обновляет.

## Запуск backend

Из корня репозитория:

```powershell
cd apps/backend
pnpm run dev
```

Оставь окно с backend запущенным. Открой второе окно PowerShell из корня репозитория и используй таблицу ниже. Для запросов к API backend должен работать на порту `5005`.

| Что проверить | Команда PowerShell | Результат |
|---|---|---|
| Получить все задачи | `curl.exe http://localhost:5005/task` | Список задач из базы в формате JSON. |
| Создать задачу | `$task = ConvertFrom-Json -InputObject (curl.exe -sS -X POST http://localhost:5005/task -H "Content-Type: application/json" -d '{"title":"Проверка API","description":"Тестовая задача","isDone":false}'); $taskId = $task.id; $task` | Создаёт незавершённую задачу, выводит её и сохраняет UUID в `$taskId` для следующих запросов. |
| Получить одну задачу | `curl.exe "http://localhost:5005/task/$taskId"` | Возвращает созданную задачу по UUID. Сначала выполни команду создания выше. |
| Обновить задачу | `curl.exe -X PATCH "http://localhost:5005/task/$taskId" -H "Content-Type: application/json" -d '{"isDone":true}'` | Меняет статус на выполненный и возвращает обновлённую задачу. Сначала выполни команду создания выше. |
| Удалить задачу | `curl.exe -X DELETE "http://localhost:5005/task/$taskId"` | Удаляет тестовую задачу и возвращает удалённую запись. Сначала выполни команду создания выше. |

Если `PORT` в `apps/backend/.env` отличается от `5005`, замени порт во всех URL. Запросить строки таблицы напрямую можно из корня репозитория:

```powershell
docker compose exec postgres psql -U user -d app -c 'SELECT * FROM "Task";'
```

Если появится `EADDRINUSE`, порт `5005` уже занят другим backend. Останови предыдущий экземпляр сочетанием Ctrl+C.

Остановить PostgreSQL, сохранив данные:

```powershell
docker compose down
```
