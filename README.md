# Прокат велосипедов

Учебный проект для учёта велосипедов, клиентов, тарифов, выдачи, возврата и оплаты. В лабораторной работе № 8 подготовлена среда разработки. Сервер Express подключается к PostgreSQL через Sequelize и создаёт учебную таблицу tutorials. Операции проката пока не реализованы.

Автор — Абдураманов Ариф.

## Запуск в Docker Desktop

1. Скопируйте в корне проекта `.env.sample` в `.env` и задайте свой пароль в `POSTGRESDB_ROOT_PASSWORD` перед первым запуском.
2. Выполните `docker compose up -d --build --wait`.
3. Проверьте `docker compose ps`, откройте [приложение](http://localhost:6868) и [проверку БД](http://localhost:6868/health).
4. Для автоматической проверки с Node.js 22 или новее выполните `node --test trade-app/server.test.js`.

Для pgAdmin используйте 127.0.0.1, порт 5433, базу bike_rental, пользователя bike и пароль из локального файла .env. В сети Compose приложение обращается к postgresdb на порту 5432.

## Локальный запуск Node.js

Запустите `docker compose up -d postgresdb`. В каталоге trade-app скопируйте .env.sample в .env, заполните DB_PASSWORD тем же паролем, выполните `npm ci` и `npm start`. Откройте http://localhost:8080.

## Остановка

В корне проекта выполните `docker compose down`. Данные PostgreSQL сохраняются в именованном томе db. Не включайте файлы .env в коммиты.
