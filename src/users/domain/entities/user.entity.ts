
type UserProps = {
    id?: string;
    email: string;
    username: string;
    password: string;
};

export class User {
    public readonly id?: string;
    public email: string;
    public username: string;
    public password: string;

    constructor({ id, email, username, password }: UserProps) {
        this.id = id;
        this.email = email;
        this.username = username;
        this.password = password;
    }
}
