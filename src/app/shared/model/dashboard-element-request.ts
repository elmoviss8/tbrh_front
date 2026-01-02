export interface IDashboardElementRequest {
  idDashboard?: number;
  idDomaine?: number;
  idObjectif?: number;
  idIndicateur?: number;
}


export class DashboardElementRequest implements IDashboardElementRequest {
    constructor(
  public idDashboard?: number,
  public idDomaine?: number,
  public idObjectif?: number,
  public idIndicateur?: number
    ){}
}