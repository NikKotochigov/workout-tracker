import { Controller, Get } from '@nestjs/common';
import { HealthResponse, HealthResponseSchema } from '@workout/shared';

@Controller('health')
export class HealthController {
  @Get()
  getHealth(): HealthResponse {
    return HealthResponseSchema.parse({
      status: 'ok',
      service: 'workout-api',
      timestamp: new Date().toISOString(),
    });
  }
}
