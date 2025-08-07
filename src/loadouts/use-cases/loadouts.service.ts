import { Injectable } from '@nestjs/common';
import { LoadoutRepository }  from 'src/loadouts/domain/repositories/loadout.repository';
import { Loadout } from 'src/loadouts/domain/entities/loadout.entity';

@Injectable()
export class LoadoutsService {
  constructor(private readonly repository: LoadoutRepository){}
  
  findAll() {
    return this.repository.findAll();
  }

  findById( id: string) {
    return this.repository.findById(id);
  }

  findByUserId(userId: string): Promise<Loadout[]> {
    return this.repository.findByUserId(userId);
  }

  create(loadoutData: Omit<Loadout, 'id'>) {
    console.log('Data recibida en create:', loadoutData);
    return this.repository.create(
      new Loadout(loadoutData),
    )
  }

  update(id: string, loadoutData: Partial<Loadout>) {
    return this.repository.update(id, loadoutData);
  }

  delete(id: string) {
    return this.repository.delete(id);
  }
}
