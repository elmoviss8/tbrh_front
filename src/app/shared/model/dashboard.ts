import { Domaine } from "./domaine";
import { Indicateur } from "./indicateur";
import { Objectif } from "./objectif";

export interface IDashboard {
    id?: number;
    reference?: string;
    dateElaboration?: string;
    statut?: string;
    domaines?: Domaine[];
    domaineId?: number,
    objectifs?: Objectif[],
    objectifId?: number,
    indicateurs?: Indicateur[],
    indicateurId?: number,
    structureId?: number
    
}

export class Dashboard implements IDashboard {
    constructor(
        public id?: number,
        public reference?: string,
        public dateElaboration?: string,
        public     statut?: string,
        public domaines?: Domaine[],
        public objectifs?: Objectif[],
        public    objectifId?: number,
        public indicateurs?: Indicateur[],
        public indicateurId?: number,
        public structureId?: number
    ){}
}