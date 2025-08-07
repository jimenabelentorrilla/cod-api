import { Injectable } from '@nestjs/common';
import { LoadoutRepository } from 'src/loadouts/domain/repositories/loadout.repository';
import { Loadout } from 'src/loadouts/domain/entities/loadout.entity';
import { PrismaClient } from 'generated/prisma';

@Injectable()
export class LoadoutPrismaRepository implements LoadoutRepository {
    private prisma = new PrismaClient();

    async findAll(): Promise<Loadout[]> {
        return this.prisma.loadout.findMany();
    }

    async findById(id: string): Promise<Loadout | null> {
        return this.prisma.loadout.findUnique({ where: { id } });
    }
    
    async findByUserId(userId: string): Promise<Loadout[]> {
    return this.prisma.loadout.findMany({
        where: { userId },
    });
}

    async create(loadout: Omit<Loadout, 'id'>): Promise<Loadout> {
        const created = await this.prisma.loadout.create({
            data: {
                name: loadout.name,
                primaryWeapon: loadout.primaryWeapon,
                secondaryWeapon: loadout.secondaryWeapon,
                perks: loadout.perks,
                userId: loadout.userId,
            },
        });
        console.log('Loadout creado:', created);
        return created;
    }

    async update(id: string, data: Partial<Loadout>): Promise<Loadout | null> {
        try {
            return await this.prisma.loadout.update({ where: { id }, data });
        } catch {
            return null;
        }
    }

    async delete(id: string): Promise<boolean> {
        try {
            await this.prisma.loadout.delete({ where: { id } });
            return true;
        } catch {
            return false;
        }
    }
}