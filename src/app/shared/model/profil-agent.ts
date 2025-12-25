export interface IProfilAgent {
    id?: number;
    name?: string;
    libelle?: string;
    actif?: boolean;
    deleteFlag?: boolean;
}

export class ProfilAgent implements IProfilAgent {
    constructor(
        public id?: number,
        public name?: string,
        public libelle?: string,
        public actif?: boolean,
        public deleteFlag?: boolean
    ) {}
}
