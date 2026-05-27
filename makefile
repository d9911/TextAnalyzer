.PHONY: up down build logs restart clean

# Запуск всех микросервисов, RabbitMQ и фронтенда в фоновом режиме
up:
	docker-compose up -d

# Остановка всех сервисов
down:
	docker-compose down

# Пересборка всех образов (нужно, если ты добавил новые пакеты в package.json)
build:
	docker-compose build

# Запуск с принудительной пересборкой
up-build:
	docker-compose up --build -d

# Просмотр логов всех контейнеров в реальном времени
logs:
	docker-compose logs -f

# Перезапуск всего проекта
restart: down up

# Полная очистка: остановка контейнеров и удаление данных (очистит очередь RabbitMQ)
clean:
	docker-compose down -v