import { Module } from '@nestjs/common';
import { LoadoutsService } from './use-cases/loadouts.service';
import { LoadoutsController } from './controllers/loadouts.controller';
import { LoadoutRepository } from './domain/repositories/loadout.repository';
import { LoadoutPrismaRepository } from './infrastructure/prisma/loadout-prisma.repository';

@Module({
  controllers: [LoadoutsController],
  providers: [
    LoadoutsService,
    {
      provide: LoadoutRepository,
      useClass: LoadoutPrismaRepository,
    },
  ],
})
export class LoadoutsModule {}
