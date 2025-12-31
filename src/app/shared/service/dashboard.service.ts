import { Injectable } from '@angular/core';
import { IDashboard } from '../model/dashboard';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { Observable } from 'rxjs';
import { createRequestOption } from '../util/request-util';
import { LazyLoadEvent } from 'primeng/api';
import { IDashboardElementRequest } from '../model/dashboard-element-request';
type EntityResponseType = HttpResponse<IDashboard>;
type EntityArrayResponseType = HttpResponse<IDashboard[]>;
const dashboardUrl = environment.dashbordResource;


@Injectable({
  providedIn: 'root'
})
export class DashboardService {

 
  constructor(private http:HttpClient) { }
 
   create(dashboard: IDashboard): Observable<EntityResponseType> {
         return this.http.post<IDashboard>(`${dashboardUrl}/new`, dashboard, { observe: 'response' });
 
   }
 
   update(dashboard: IDashboard): Observable<EntityResponseType> {
   
     return this.http.put<IDashboard>(`${dashboardUrl}/update`, dashboard, { observe: 'response' });
     
   }
   find(id: number): Observable<EntityResponseType> {
     return this.http.get<IDashboard>(`${dashboardUrl}/${id}`, { observe: 'response' });
   }
 
   query(req?: any): Observable<EntityArrayResponseType> {
     const options = createRequestOption(req);
            return this.http.get<IDashboard[]>(`${dashboardUrl}/list-page`, { params: options, observe: 'response' });
      
   }
 
   
 
   findAll(event?: LazyLoadEvent): Observable<EntityArrayResponseType> {
            return this.http.get<IDashboard[]>(`${dashboardUrl}/list`, { observe: 'response' });
   }
 
   delete(id: number): Observable<HttpResponse<{}>> {
     return this.http.delete(`${dashboardUrl}/${id}`, { observe: 'response' });
   }


   ajoutDomaine(
  request: IDashboardElementRequest
): Observable<EntityResponseType> {
  return this.http.post<IDashboard>(
    `${dashboardUrl}/new-domaine`,
    request,
    { observe: 'response' }
  );
}
ajoutObjectif(request: IDashboardElementRequest) {
  return this.http.post<IDashboard>(`${dashboardUrl}/new-objectif`, request, { observe: 'response' });
}

ajoutIndicateur(request: IDashboardElementRequest) {
  return this.http.post<IDashboard>(`${dashboardUrl}/new-indicateur`, request, { observe: 'response' });
}

}
