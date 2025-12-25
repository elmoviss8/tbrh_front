import { HttpClient, HttpResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IProfilAgent } from '../model/profil-agent';
import { Observable } from 'rxjs';
import { LazyLoadEvent } from 'primeng/api';
import { environment } from 'src/environments/environment';
import { createRequestOption } from '../util/request-util';
import { IUserAccount } from '../model/user-account';

type EntityResponseType = HttpResponse<IUserAccount>;
type EntityArrayResponseType = HttpResponse<IUserAccount[]>;
const userAccountUrl = environment.userAccountResource;
const userAccountUrl2 = environment.profilResource2;

@Injectable({
  providedIn: 'root'
})
export class UserAccountService {



  constructor(private http:HttpClient) { }
 create(categorie: IUserAccount): Observable<EntityResponseType> {
  return this.http.post<IUserAccount>(`${userAccountUrl}/new`, categorie, { observe: 'response' });
}

update(categorie: IUserAccount): Observable<EntityResponseType> {
  return this.http.put<IUserAccount>(`${userAccountUrl2}/update`, categorie, { observe: 'response' });
}
  find(id: number): Observable<EntityResponseType> {
    return this.http.get<IUserAccount>(`${userAccountUrl}/${id}`, { observe: 'response' });
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
     return this.http.get<IUserAccount[]>(userAccountUrl, { params: options, observe: 'response' });
  }

  findAll(event?: LazyLoadEvent): Observable<EntityArrayResponseType> {
    return this.http.get<IUserAccount[]>(userAccountUrl, { observe: 'response' });
  }

  delete(id: number): Observable<HttpResponse<{}>> {
    return this.http.delete(`${userAccountUrl}/${id}`, { observe: 'response' });
  }
}
