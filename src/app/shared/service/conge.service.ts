import { HttpClient, HttpResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { LazyLoadEvent } from 'primeng/api';
import { environment } from 'src/environments/environment';
import { createRequestOption } from '../util/request-util';
import { IConge } from '../model/conge';

type EntityResponseType = HttpResponse<IConge>;
type EntityArrayResponseType = HttpResponse<IConge[]>;

const congeUrl = environment.congeResource;

@Injectable({
  providedIn: 'root'
})
export class CongeService {

  constructor(private http: HttpClient) {}

  /** Création */
  create(conge: IConge): Observable<EntityResponseType> {
    return this.http.post<IConge>(
      `${congeUrl}/add`,
      conge,
      { observe: 'response' }
    );
  }

  /** Mise à jour */
  update(conge: IConge): Observable<EntityResponseType> {
    return this.http.put<IConge>(
      `${congeUrl}/update`,
      conge,
      { observe: 'response' }
    );
  }

  /** Consultation */
  find(id: number): Observable<EntityResponseType> {
    return this.http.get<IConge>(
      `${congeUrl}/view/${id}`,
      { observe: 'response' }
    );
  }

  /** Liste paginée */
  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IConge[]>(
      `${congeUrl}/view/liste-page`,
      { params: options, observe: 'response' }
    );
  }

  /** Liste simple */
  findAll(event?: LazyLoadEvent): Observable<EntityArrayResponseType> {
    return this.http.get<IConge[]>(
      `${congeUrl}/view/liste`,
      { observe: 'response' }
    );
  }

  /** Suppression */
  delete(id: number): Observable<HttpResponse<{}>> {
    return this.http.delete(
      `${congeUrl}/delete/${id}`,
      { observe: 'response' }
    );
  }
}
