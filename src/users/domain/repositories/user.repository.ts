import { User } from "src/users/domain/entities/user.entity";

export abstract class UserRepository {
    abstract findAll(): Promise<User[]>;
    abstract findById(id: string): Promise<User | null>;
    abstract create(user: Omit<User, 'id'>): Promise<User>;
    abstract update(id: string, user: Partial<User>): Promise<User | null>;
    abstract delete(id: string): Promise<boolean>;
}