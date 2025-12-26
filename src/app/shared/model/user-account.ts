export interface IUserAccount {
    id?: number;
    name?: string;
    libelle?: string;
}

export class UserAccount implements IUserAccount {
    constructor(
        public id?: number,
        public name?: string,
        public libelle?: string
    ) {}
}
