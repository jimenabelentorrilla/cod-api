export class User {
    public id?: string;
    public email: string;
    public username: string;
    public password: string;

    constructor({
        id,
        email,
        username,
        password,
    }: {
        id?: string;
        email: string;
        username: string;
        password: string;
    }) {
        this.id = id;
        this.email = email;
        this.username = username;
        this.password =  password;
    }
}
