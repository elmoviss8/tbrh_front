import { StatutFormation, TypeFormateur } from "./enumeration";

export interface IFormation {
  id?: number;
  code?: string;
  theme?: string;
  budgetPrivisionnel?: number;
  budgetReel?: number;
  dateDebut?: Date;
  dateFin?: Date | null;
  statut?: StatutFormation | null ;
  formateur?: TypeFormateur | null;
}

export class Formation implements IFormation {
  constructor(
    public id?: number,
    public code?: string,
    public theme?: string,
    public budgetPrivisionnel?: number,
    public budgetReel?: number,
    public dateDebut?: Date,
    public dateFin?: Date | null,
    public statut?: StatutFormation | null,
    public formateur?: TypeFormateur | null
  ) {}
}