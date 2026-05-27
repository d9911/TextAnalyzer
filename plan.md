### FASE 1: МИКРОСЕРВИСЫ NEST.JS
- [ ] Создать 3 Nest.js приложения
  - [ ] producer-service
  - [ ] consumer-service
  - [ ] notification-service

### FASE 2: RABBITMQ ИНТЕГРАЦИЯ
- [ ] Producer
  - [ ] Генерация UUID для идемпотентности
  - [ ] JSON сериализация
  - [ ] Подтверждение отправки
  - [ ] Retry механизм (exponential backoff)
  - [ ] Error handling

- [ ] Consumer
  - [ ] Получение сообщений
  - [ ] Ручное подтверждение (ack)
  - [ ] Dead Letter Queue для ошибок
  - [ ] Retry логика
  - [ ] Логирование

### FASE 3: TELEGRAM СЕРВИС
- [ ] Telegram Bot API интеграция
- [ ] Парсинг входящих событий
- [ ] Форматирование сообщений
- [ ] Error handling

### FASE 4: DEVOPS
- [ ] docker-compose.yml (RabbitMQ, PostgreSQL, 3 сервиса)
- [ ] Dockerfiles для каждого сервиса
- [ ] Environment переменные (.env.example)
- [ ] Health checks

### FASE 5: ДОКУМЕНТАЦИЯ
- [ ] README с инструкциями
- [ ] Swagger для всех сервисов
- [ ] Архитектурные диаграммы
- [ ] Примеры API вызовов

### FASE 6: ТЕСТИРОВАНИЕ (PLUS)
- [ ] Unit тесты (Jest)
- [ ] E2E тесты для RabbitMQ
- [ ] Integration тесты
- [ ] Minimum 70% coverage
