import { IStructure } from "./structure";

export interface IAffectation {
  id?: number;
  dateOccupation?: string; // ISO (yyyy-MM-dd)

  // Relation pour affichage
  structure?: IStructure;

  // Champs techniques (POST / PUT)
  agentId?: number;
  structureId?: number;
}


export class Affectation implements IAffectation {
  constructor(
    public id?: number,
    public dateOccupation?: string,
    public structure?: IStructure,

    // IDs techniques
    public agentId?: number,
    public structureId?: number
  ) {}
}
