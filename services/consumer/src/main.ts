import { NestFactory } from '@nestjs/core';
import { Module, Controller, Logger, Inject } from '@nestjs/common';
import { MessagePattern, Payload, Ctx, RmqContext, Transport, ClientProxy, ClientsModule } from '@nestjs/microservices';

@Controller()
class ConsumerController {
  private readonly logger = new Logger(ConsumerController.name);
  constructor(@Inject('NOTIFY_SERVICE') private notifyClient: ClientProxy) {}

  @MessagePattern('process_task')
  async handleTask(@Payload() data: any, @Ctx() context: RmqContext) {
    const channel = context.getChannelRef();
    const originalMsg = context.getMessage();

    try {
      this.logger.log(`Processing event ID: ${data.id}`);

      // Имитация бизнес-логики обработки...

      // Отправляем команду на уведомление
      this.notifyClient.emit('send_tg_notification', {
        id: data.id,
        message: `Event ${data.id} successfully processed!`
      });

      // Ручное подтверждение успешной обработки (ACK)
      channel.ack(originalMsg);
      this.logger.log(`Event ${data.id} ACKed`);
    } catch (error) {
      this.logger.error(`Error processing event ${data.id}`, error);
      // Если ошибка - возвращаем в очередь (NACK с requeue = true)
      channel.nack(originalMsg, false, true);
    }
  }
}

@Module({
  imports: [
    ClientsModule.register([{
      name: 'NOTIFY_SERVICE',
      transport: Transport.RMQ,
      options: {
        urls: [process.env.RABBITMQ_URL || 'amqp://localhost:5672'],
        queue: 'notify_queue',
        queueOptions: { durable: true }
      },
    }]),
  ],
  controllers: [ConsumerController],
})
class AppModule {}

async function bootstrap() {
  const app = await NestFactory.createMicroservice(AppModule, {
    transport: Transport.RMQ,
    options: {
      urls: [process.env.RABBITMQ_URL || 'amqp://localhost:5672'],
      queue: 'tasks_queue',
      noAck: false, // Обязательно false для ручного ACK/NACK
      queueOptions: { durable: true },
    },
  });
  await app.listen();
}
bootstrap();