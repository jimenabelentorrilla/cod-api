// Logica de negocio de mi aplicación
// Al contrario de una entidad, es un contrato (clase abstracta)
// Las clases abstractas las tengo que extender para que se cumplan.
// Defino que quiero que tenga cada clase, defino los métodos.


import { Loadout } from 'src/loadouts/domain/entities/loadout.entity';

export abstract class LoadoutRepository {
    abstract findAll(): Promise<Loadout[]>;
    abstract findById(id: string): Promise<Loadout | null>;
    abstract create(loadout: Omit<Loadout, 'id'>): Promise<Loadout>;
    abstract update(id: string, loadout: Partial<Loadout>): Promise<Loadout | null>;
    abstract delete(id: string): Promise<boolean>;

    abstract findByUserId(userId: string): Promise<Loadout[]>;
}