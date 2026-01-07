import { IEmploi } from "./emploi";


export interface IAgentEmploi {
  id?: number;
  dateOccupation?: string; // ISO (yyyy-MM-dd)

  // Relation pour affichage
  emploi?: IEmploi;

  // Champs techniques (formulaires)
  agentId?: number;
  emploiId?: number;
}



export class AgentEmploi implements IAgentEmploi {
  constructor(
    public id?: number,
    public dateOccupation?: string,
    public emploi?: IEmploi,

    // IDs techniques
    public agentId?: number,
    public emploiId?: number
  ) {}
}
