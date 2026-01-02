import { HttpClient, HttpResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

import { IFormation } from '../model/formation';
import { environment } from 'src/environments/environment';
import { createRequestOption } from '../util/request-util';
import { LazyLoadEvent } from 'primeng/api';
import { IDomaine } from '../model/domaine';

type EntityResponseType = HttpResponse<IFormation>;
type EntityArrayResponseType = HttpResponse<IFormation[]>;

const formationUrl = environment.formationResource;

@Injectable({
  providedIn: 'root'
})
export class FormationService {
  
   constructor(private http:HttpClient) { }
  
    create(formation: IFormation): Observable<EntityResponseType> {
      console.log('service formation'+ formation);
            return this.http.post<IFormation>(`${formationUrl}/add`, formation, { observe: 'response' });
      
    }

  // constructor(private http: HttpClient) {}

  // /* ================= CREATE ================= */

  // create(formation: IFormation): Observable<EntityResponseType> {
  //   const copy = this.convertDateFromClient(formation);
  //   return this.http
  //     .post<IFormation>(`${formationUrl}/add`, copy, { observe: 'response' })
  //     .pipe(map(res => this.convertDateFromServer(res)));
  // }

  /* ================= UPDATE ================= */

  update(formation: IFormation): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(formation);
    return this.http
      .put<IFormation>(`${formationUrl}/edit`, copy, { observe: 'response' })
      .pipe(map(res => this.convertDateFromServer(res)));
  }

  /* ================= FIND ONE =============== */

  find(id: number): Observable<EntityResponseType> {
    return this.http
      .get<IFormation>(`${formationUrl}/view/${id}`, { observe: 'response' })
      .pipe(map(res => this.convertDateFromServer(res)));
  }

  /* ================= PAGINATION ============== */

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IFormation[]>(`${formationUrl}/view/liste-page`, {
        params: options,
        observe: 'response'
      })
      .pipe(map(res => this.convertDateArrayFromServer(res)));
  }

  /* ================= FIND ALL ================ */

  findAll(event?: LazyLoadEvent): Observable<EntityArrayResponseType> {
    return this.http
      .get<IFormation[]>(`${formationUrl}/view/liste`, { observe: 'response' })
      .pipe(map(res => this.convertDateArrayFromServer(res)));
  }

  /* ================= DELETE ================== */

  delete(id: number): Observable<HttpResponse<{}>> {
    return this.http.delete(`${formationUrl}/delete/${id}`, {
      observe: 'response'
    });
  }

  /* ================================================= */
  /* ===== CONVERSION DES DATES (NON NEGOCIABLE) ===== */
  /* ================================================= */

  protected convertDateFromClient(formation: IFormation): IFormation {
    return Object.assign({}, formation, {
      dateDebut: formation.dateDebut
        ? formation.dateDebut.toISOString()
        : null,
      dateFin: formation.dateFin
        ? formation.dateFin.toISOString()
        : null
    });
  }

  protected convertDateFromServer(
    res: EntityResponseType
  ): EntityResponseType {
    if (res.body) {
      res.body.dateDebut = res.body.dateDebut
        ? new Date(res.body.dateDebut)
        : undefined;
      res.body.dateFin = res.body.dateFin
        ? new Date(res.body.dateFin)
        : undefined;
    }
    return res;
  }

  protected convertDateArrayFromServer(
    res: EntityArrayResponseType
  ): EntityArrayResponseType {
    if (res.body) {
      res.body.forEach((formation: IFormation) => {
        formation.dateDebut = formation.dateDebut
          ? new Date(formation.dateDebut)
          : undefined;
        formation.dateFin = formation.dateFin
          ? new Date(formation.dateFin)
          : undefined;
      });
    }
    return res;
  }
}
