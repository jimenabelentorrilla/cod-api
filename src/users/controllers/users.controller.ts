import { Controller, Get, Post, Body, Put, Param, Delete } from '@nestjs/common';
import { UsersService } from '../use-cases/users.service';
import { User } from 'src/users/domain/entities/user.entity';

@Controller('users')
export class UsersController {
  constructor(private readonly service: UsersService) {}

  @Get()
    findAll() {
      return this.service.findAll();
  }

  @Get(':id')
    findOne(@Param('id') id: string) {
      return this.service.findById(id);
  }

  @Post()
  create(@Body() data: Omit<User, 'id'>) {
    return this.service.create(data);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() data: Partial<User>) {
    return this.service.update(id, data);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.service.delete(id);
  }
}
