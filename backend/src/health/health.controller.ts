import { Controller, Get } from '@nestjs/common';

// Render's health check. It does not touch the database, so a Supabase outage
// does not make Render restart a service that is otherwise fine.
@Controller('health')
export class HealthController {
  @Get()
  check() {
    return { status: 'ok' };
  }
}
