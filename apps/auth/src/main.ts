import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { AuthModule } from './auth.module';

async function bootstrap() {
  try {
    const app = await NestFactory.create(AuthModule);
    app.enableCors();

    const configService = app.get(ConfigService);
    const PORT = configService.get<number>('PORT', 3002);
    await app.listen(PORT);
    console.log(`Auth Service is running on port ${PORT}`);
  } catch (error) {
    console.error('Error starting the application:', error);
    process.exit(1);
  }
}

void bootstrap();
