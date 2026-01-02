import { IAgent } from './agent';

export interface IConge {
  id?: number;
  dateDebut?: Date;
  dureeFin?: number;
  refDecision?: string;
  agent?: IAgent;
}

export class Conge implements IConge {
  constructor(
    public id?: number,
    public dateDebut?: Date,
    public dureeFin?: number,
    public refDecision?: string,
    public agent?: IAgent
  ) {}
}
