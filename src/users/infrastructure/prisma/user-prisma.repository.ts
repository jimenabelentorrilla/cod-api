import { Injectable } from '@nestjs/common';
import { UserRepository } from 'src/users/domain/repositories/user.repository';
import { User } from 'src/users/domain/entities/user.entity';
import { PrismaClient } from 'generated/prisma';

@Injectable()
export class UserPrismaRepository implements UserRepository {
    private prisma = new PrismaClient();

    async findAll(): Promise<User[]> {
        return this.prisma.user.findMany();
    }

    async findById(id: string): Promise<User | null> {
        return this.prisma.user.findUnique({ where: { id } });
    }

    async create(user: Omit<User, 'id'>): Promise<User> {
        const existing = await this.prisma.user.findUnique({
            where: { email: user.email },
        });

        if (existing) {
            throw new Error('El usuario ya existe con ese email');
        }

        return this.prisma.user.create({
            data: {
                email: user.email,
                username: user.username,
                password: user.password,
            },
        });
    }

    async update(id: string, data: Partial<User>): Promise<User | null> {
        try {
            return await this.prisma.user.update({ where: { id }, data });
        } catch {
            return null;
        }
    }

    async delete(id: string): Promise<boolean> {
        try {
            await this.prisma.user.delete({ where: { id } });
            return true;
        } catch {
            return false;
        }
    }
}