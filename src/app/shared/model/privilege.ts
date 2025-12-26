export interface IPrivilege {
    id?: number;
    code?: string | null;
    libelle?: string;
    isChecked?: boolean;
    isDeleted?: boolean;
}

export class Privilege implements IPrivilege {

    constructor(
        public id?: number, 
        public code?: string | null,
        public libelle?: string,
        public isChecked?: boolean,
        public isDeleted?: boolean
       ){}
}