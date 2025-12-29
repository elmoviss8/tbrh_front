import { Objectif } from "./objectif";

export interface IDomaine {
    id?:number;
    code?: string;
    libelle?:string;
    objectifs?: Objectif [] 
    
}

export class Domaine implements IDomaine{
    constructor(
        public id?: number, 
        public code?: string,
        public libelle?: string,
        public objectifs?: Objectif [] 
    ){}
}

