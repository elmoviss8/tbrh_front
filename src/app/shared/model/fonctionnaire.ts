import { IMinistere, Ministere } from './ministere';
import { IFonction } from './fonction';
import { IProfilAgent } from './profil-agent';
import { Note } from './note';
import { IStructure } from './structure';
import { Agent } from './agent';
import { IEmploi } from './emploi';
import { IAffectation } from './affectation';
import { IAgentEmploi } from './agent-emploi';

export interface IFonctionnaire {
    id?: number | null;
    nom?: string;
    prenoms?: string;
    telephone?: string;
    adresse?: string;
    echelon?: string;
    echelle?: string;
    classe?: string;
    categorie?: string;
    resetKey?: string;
    resetDate?: Date;
    dateRecrutement?: Date;
    dateIntegration?: Date;
    nip?: string;
    iup?: string;
    numeroCNIB?: string;
    lieuNaissance?: string;
    dateNaissance?: string;
    nomJeuneFille?: string;
    structure?: IStructure;
    superieurHierarchique?: Agent;
    ministereInstitution?: IMinistere;
    fonction?: IFonction;
    sexe?: string;
    sousPosition?: string;
    uniteAdministrative?: string;
    codeAffiliation?: string;
    codeGenere?: string;
    password?: string;
    profil?: IFonction;
    emploi?: IEmploi;
    affectation?:IAffectation;
    matricule?: string;
    mail?: string;
    actif?: boolean;
    profil_agent?: IProfilAgent;
    affectations?: IAffectation[];
    fonctions?: IFonction[];
 
   // 🔹 AJOUTS
   
    emplois?: IAgentEmploi[];
    

    
}

export class Fonctionnaire implements IFonctionnaire {

    constructor(
        public id?: number | null,
        public nom?: string,
        public nomJeuneFille?: string,
        public prenoms?: string,
        public telephone?: string,
        public dateNaissance?: string,
        public lieuNaissance?: string,
        public dateRecrutement?: Date,
        public dateIntegration?: Date,
        public adresse?: string,
        public mail?: string,
        public numeroCNIB?: string,
        public nip?: string,
        public iup?: string,
        public position?: string,
        public echelon?: string,
        public echelle?: string,
        public classe?: string,
        public categorie?: string,
        public profil_agent?: IProfilAgent,
        public resetKey?: string,
        public resetDate?: Date,
        public ministereInstitution?: Ministere,
        public structure?: IStructure,
        //public superieurHierarchique?: Agent,
        public fonction?: IFonction,
        public sexe?: string,
        public sousPosition?: string,
        public uniteAdministrative?: string,
        public codeAffiliation?: string,
        public codeGenere?: string,
        public password?: string,
        public profil?: IFonction,
        public matricule?: string,
        public emailAddress?: string,
        public actif?: boolean,
        public emploi?: IEmploi,
        public affectation?: IAffectation,
        // 🔹 AJOUTS
        public emplois?: IAgentEmploi[],
        public emploiCourant?: IEmploi,
        public affectations?: IAffectation[],

        
    ) {}
}

export interface IFoncNote {
    note?: Note;
    fonctionnaire?: Fonctionnaire;
}

export class FoncNote implements IFoncNote {
    constructor(public note?: Note, public fonctionnaire?: Fonctionnaire) {}
}

export interface IFct {
    id?: number | null;
    matricule?: string;
    nom?: string;
    prenom?: string;
    profil?: IFonction;
}

export class Fct implements IFct {
    constructor(
        public id?: number | null,
        public matricule?: string,
        public nom?: string,
        public prenom?: string,
        public profil?: IFonction
    ) {}
}

export class ChangePasswordVo {
    currentPassword?: string;
    newPassword?: string;
}

