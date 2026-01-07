import { IFonction } from "./fonction";


export interface IAgentFonction {
  id?: number;
  dateOccupation?: string; // ISO string venant du backend

  // Relations
  fonction?: IFonction;

  // Technique (formulaire / POST)
  agentId?: number;
  fonctionId?: number;
}

export class AgentFonction implements IAgentFonction {
  constructor(
    public id?: number,
    public dateOccupation?: string,
    public fonction?: IFonction,

    // IDs techniques
    public agentId?: number,
    public fonctionId?: number
  ) {}
}
