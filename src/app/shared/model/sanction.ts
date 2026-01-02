import { TypeSanction } from "./enumeration";

export interface ISanction {
  id?: number;
  libelle?: string;
  code?: string;
  type?: TypeSanction;
}


export class Sanction implements ISanction {
  constructor(
    public id?: number,
    public libelle?: string,
    public code?: string,
    public type?: TypeSanction
  ) {}
}