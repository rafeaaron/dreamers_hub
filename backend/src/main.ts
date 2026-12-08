import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { configureApp } from './configure-app.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  configureApp(app);
  // Render sets PORT. 3001 keeps local runs clear of the Next.js dev server.
  await app.listen(process.env.PORT ?? 3001);
}
await bootstrap();
