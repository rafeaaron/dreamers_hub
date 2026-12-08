import { INestApplication } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

// Shared by main.ts and the e2e tests so both run the same setup.
export function configureApp(app: INestApplication) {
  const origins = app
    .get(ConfigService)
    .get<string>('CORS_ORIGINS', 'http://localhost:3000')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

  app.enableCors({ origin: origins });
}
