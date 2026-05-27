import { NestFactory } from '@nestjs/core';
import { Module, Controller, Logger } from '@nestjs/common';
import { MessagePattern, Payload, Ctx, RmqContext, Transport } from '@nestjs/microservices';

@Controller()
class NotificationController {
  private readonly logger = new Logger(NotificationController.name);

  @MessagePattern('send_tg_notification')
  async handleNotify(@Payload() data: any, @Ctx() context: RmqContext) {
    const channel = context.getChannelRef();
    const originalMsg = context.getMessage();

    try {
      const token = process.env.TELEGRAM_BOT_TOKEN;
      const chatId = process.env.TELEGRAM_CHAT_ID;
      const text = encodeURIComponent(data.message);

      // Минимальный код для отправки в ТГ
      const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage?chat_id=${chatId}&text=${text}`);

      if (!res.ok) throw new Error(`Telegram API Error: ${res.statusText}`);

      this.logger.log(`Telegram notification sent for ID: ${data.id}`);
      channel.ack(originalMsg);
    } catch (error) {
      this.logger.error(`Failed to send TG notification for ${data.id}`, error);
      // Откладываем повторную попытку при ошибке сети
      channel.nack(originalMsg, false, true);
    }
  }
}

@Module({ controllers: [NotificationController] })
class AppModule {}

async function bootstrap() {
  const app = await NestFactory.createMicroservice(AppModule, {
    transport: Transport.RMQ,
    options: {
      urls: [process.env.RABBITMQ_URL || 'amqp://localhost:5672'],
      queue: 'notify_queue',
      noAck: false,
      queueOptions: { durable: true },
    },
  });
  await app.listen();
}
bootstrap();