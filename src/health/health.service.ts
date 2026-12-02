import {
  Injectable,
  ServiceUnavailableException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { RedisCacheService } from '../redis/redis-cache.service';

export interface HealthCheckResult {
  status: 'ok';
  database: 'up';
  redis: 'up';
}

@Injectable()
export class HealthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly cache: RedisCacheService,
  ) {}

  async check(): Promise<HealthCheckResult> {
    const [database, redis] = await Promise.all([
      this.prisma.$queryRaw`SELECT 1`.then(
        () => true,
        () => false,
      ),
      this.cache.ping().then(
        () => true,
        () => false,
      ),
    ]);

    if (!database || !redis) {
      throw new ServiceUnavailableException({
        status: 'error',
        database: database ? 'up' : 'down',
        redis: redis ? 'up' : 'down',
      });
    }

    return {
      status: 'ok',
      database: 'up',
      redis: 'up',
    };
  }
}