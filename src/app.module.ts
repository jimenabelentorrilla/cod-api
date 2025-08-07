import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { LoadoutsModule } from './loadouts/loadouts.module';
import { UsersModule } from './users/users.module';

@Module({
  imports: [LoadoutsModule, UsersModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
