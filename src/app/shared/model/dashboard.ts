import { Domaine } from "./domaine";
import { Indicateur } from "./indicateur";
import { Objectif } from "./objectif";

export interface IDashboard {
    id?: number;
    reference?: string;
    dateElaboration?: string;
    statut?: string;
    domaine?: Domaine;
    domaineId?: number,
    objectif?: Objectif,
    objectifId?: number,
    indicateur?: Indicateur,
    indicateurId?: number,
    structureId?: number
}

export class Dashboard implements IDashboard {
    constructor(
        public id?: number,
        public reference?: string,
        public dateElaboration?: string,
        public     statut?: string,
        public domaine?: Domaine,
        public objectif?: Objectif,
        public    objectifId?: number,
        public indicateur?: Indicateur,
        public indicateurId?: number,
        public structureId?: number
    ){}
}