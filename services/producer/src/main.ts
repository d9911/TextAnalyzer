import { NestFactory } from '@nestjs/core';
import { Module, Controller, Post, Body, Inject } from '@nestjs/common';
import { ClientProxy, ClientsModule, Transport } from '@nestjs/microservices';
import { v4 as uuidv4 } from 'uuid';

// --- CONTROLLER ---
@Controller('api/events')
class ProducerController {
  constructor(@Inject('RABBITMQ_SERVICE') private client: ClientProxy) {}

  @Post('send')
  async sendMessage(@Body() data: any) {
    // 1. Уникальный ID для идемпотентности
    const payload = { id: uuidv4(), data, timestamp: new Date() };

    // 2. Отправка в очередь (сериализация в JSON под капотом Nest)
    this.client.emit('process_task', payload);

    return { success: true, message: 'Event queued', payload };
  }
}

// --- MODULE ---
@Module({
  imports: [
    ClientsModule.register([{
      name: 'RABBITMQ_SERVICE',
      transport: Transport.RMQ,
      options: {
        urls: [process.env.RABBITMQ_URL || 'amqp://localhost:5672'],
        queue: 'tasks_queue',
        queueOptions: { durable: true }, // Очередь переживет рестарт брокера
      },
    }]),
  ],
  controllers: [ProducerController],
})
class AppModule {}

// --- BOOTSTRAP ---
async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // Здесь же можно подключить Swagger:
  // const document = SwaggerModule.createDocument(app, new DocumentBuilder().build());
  // SwaggerModule.setup('api/docs', app, document);
  await app.listen(3000);
}
bootstrap();