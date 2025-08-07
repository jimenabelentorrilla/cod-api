export class Loadout {
    public id?: string;
    public name: string;
    public primaryWeapon: string;
    public secondaryWeapon: string;
    public perks: string[];
    public userId: string;

    constructor({
        id,
        name,
        primaryWeapon,
        secondaryWeapon,
        perks,
        userId,
    }: {
        id?: string;
        name: string;
        primaryWeapon: string;
        secondaryWeapon: string;
        perks: string[];
        userId: string;
    }) {
        this.id = id;
        this.name = name;
        this.primaryWeapon = primaryWeapon;
        this.secondaryWeapon = secondaryWeapon;
        this.perks = perks;
        this.userId = userId; 
    }
}
