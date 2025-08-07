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

  create(loadoutData: Omit<Loadout, 'id'>) {
    return this.repository.create(
      new Loadout({
        name: loadoutData.name,
        primaryWeapon: loadoutData.primaryWeapon,
        secondaryWeapon: loadoutData.secondaryWeapon,
        perks: loadoutData.perks,
        userId: loadoutData.userId
      }),
    )
  }

  update(id: string, loadoutData: Partial<Loadout>) {
    return this.repository.update(id, loadoutData);
  }

  delete(id: string) {
    return this.repository.delete(id);
  }
}
