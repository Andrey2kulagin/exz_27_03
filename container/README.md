# AvitoLoader MVP Docker setup

## Что внутри
- nginx
- frontend (Next.js)
- backend (FastAPI)
- worker
- postgres
- redis
- minio

## Зачем так
Это экзаменационный MVP под ТЗ:
- единый ввод товара
- публикация в Avito
- публикация в Telegram
- генерация описания через GPT
- хранение фото
- финансовый учет и статусы

## Запуск
1. Скопируй `.env.example` в `.env`
2. Заполни ключи
3. Выполни:

```bash
docker compose up --build
```

## Адреса
- http://localhost
- backend health: http://localhost/health
- minio console: http://localhost:9001
