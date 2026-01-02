import { Dashboard } from "./dashboard";
import { Indicateur } from "./indicateur";
import { Objectif } from "./objectif";

export interface IPlanification {
    id?: number;
    code?:string;
    libelle?:string;
    cible?: string;
    reference?: string;
    seuil?:string;
    norme?:string;
    definition?:string;
    methodeCalcul?:string;
    objectif?:  Objectif;
    objectifId?: number;
    echelle?: string;
    periodicite?: string;
    dashboard?: Dashboard;
    indicateur?: Indicateur
}

export class Planification implements IPlanification{
    constructor(
     public  id?: number,
    public code?:string,
    public libelle?:string,
    public cible?: string,
    public reference?: string,
    public seuil?:string,
    public norme?:string,
    public definition?:string,
    public methodeCalcul?:string,
    public objectif?:  Objectif,
    public objectifId?: number,
    public echelle?: string,
    public periodicite?: string,
    public dashboard?: Dashboard,
    public indicateur?: Indicateur
       
    ){}
}

