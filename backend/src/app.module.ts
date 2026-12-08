import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { HealthController } from './health/health.controller.js';
import { ProjectsModule } from './projects/projects.module.js';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), ProjectsModule],
  controllers: [HealthController],
})
export class AppModule {}
