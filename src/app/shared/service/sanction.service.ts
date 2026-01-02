import { HttpClient, HttpResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { environment } from 'src/environments/environment';
import { createRequestOption } from '../util/request-util';
import { LazyLoadEvent } from 'primeng/api';
import { ISanction } from '../model/sanction';

type EntityResponseType = HttpResponse<ISanction>;
type EntityArrayResponseType = HttpResponse<ISanction[]>;

const sanctionUrl = environment.sanctionResource;

@Injectable({
  providedIn: 'root'
})
export class SanctionService {

  constructor(private http: HttpClient) {}

  /* ================= CREATE ================= */

  create(sanction: ISanction): Observable<EntityResponseType> {
    return this.http.post<ISanction>(
      `${sanctionUrl}/add`,
      sanction,
      { observe: 'response' }
    );
  }

  /* ================= UPDATE ================= */

  update(sanction: ISanction): Observable<EntityResponseType> {
    return this.http.put<ISanction>(
      `${sanctionUrl}/edit`,
      sanction,
      { observe: 'response' }
    );
  }

  /* ================= FIND ONE =============== */

  find(id: number): Observable<EntityResponseType> {
    return this.http.get<ISanction>(
      `${sanctionUrl}/view/${id}`,
      { observe: 'response' }
    );
  }

  /* ================= PAGINATION ============== */

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<ISanction[]>(
      `${sanctionUrl}/view/liste-page`,
      { params: options, observe: 'response' }
    );
  }

  /* ================= FIND ALL ================ */

  findAll(event?: LazyLoadEvent): Observable<EntityArrayResponseType> {
    return this.http.get<ISanction[]>(
      `${sanctionUrl}/view/liste`,
      { observe: 'response' }
    );
  }

  /* ================= DELETE ================== */

  delete(id: number): Observable<HttpResponse<{}>> {
    return this.http.delete(
      `${sanctionUrl}/delete/${id}`,
      { observe: 'response' }
    );
  }
}
