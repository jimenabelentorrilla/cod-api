import { Injectable } from '@nestjs/common';
import { UserRepository }  from 'src/users/domain/repositories/user.repository';
import { User } from 'src/users/domain/entities/user.entity';

@Injectable()
export class UsersService {
  constructor(private readonly repository: UserRepository){}
  
  findAll() {
    return this.repository.findAll();
  }

  findById( id: string) {
    return this.repository.findById(id);
  }

  create(userData: Omit<User, 'id'>) {
    return this.repository.create(
      new User({
        email: userData.email,
        username: userData.username,
        password: userData.password
      }),
    )
  }

  update(id: string, userData: Partial<User>) {
    return this.repository.update(id, userData);
  }

  delete(id: string) {
    return this.repository.delete(id);
  }
}
