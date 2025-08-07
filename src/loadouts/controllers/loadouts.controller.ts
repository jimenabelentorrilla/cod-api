import { Controller, Get, Post, Body, Put, Param, Delete } from '@nestjs/common';
import { LoadoutsService } from '../use-cases/loadouts.service';
import { Loadout } from 'src/loadouts/domain/entities/loadout.entity';

@Controller('loadouts')
export class LoadoutsController {
  constructor(private readonly services: LoadoutsService) { }

  @Get()
  findAll() {
    return this.services.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.services.findById(id);
  }

  @Get('user/:userId')
  findByUser(@Param('userId') userId: string): Promise<Loadout[]> {
    return this.services.findByUserId(userId);
  }

  @Post()
  create(@Body() data: Omit<Loadout, 'id'>) {
    return this.services.create(data);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() data: Partial<Loadout>) {
    return this.services.update(id, data);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.services.delete(id);
  }
}
