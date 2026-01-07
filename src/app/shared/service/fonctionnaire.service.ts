import { HttpResponse, HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { LazyLoadEvent } from 'primeng/api';
import { Observable, map } from 'rxjs';
import { environment } from 'src/environments/environment';
import { ChangePasswordVo, Fonctionnaire, IFonctionnaire } from '../model/fonctionnaire';
import { createRequestOption } from '../util/request-util';
import { GetAllFonctionnaireResponse } from '../model/get-all-fonctionnaire-response';
import { IAgentEmploi } from '../model/agent-emploi';
import { IAffectation } from '../model/affectation';
import { IAgentFonction } from '../model/agent-fonction';

type EntityResponseType = HttpResponse<IFonctionnaire>;
type EntityArrayResponseType = HttpResponse<IFonctionnaire[]>;
type GetAllEntityArrayResponseType = HttpResponse<GetAllFonctionnaireResponse[]>;

type AgentEmploiResponseType = HttpResponse<IAgentEmploi>;
type AgentEmploiArrayResponseType = HttpResponse<IAgentEmploi[]>;

type AgentFonctionResponseType = HttpResponse<IAgentFonction>;
type AgentFonctionArrayResponseType = HttpResponse<IAgentFonction[]>;

type AffectationResponseType = HttpResponse<IAffectation>;
type AffectationArrayResponseType = HttpResponse<IAffectation[]>;


const fonctionnaireUrl = environment.fonctionnaireResource;
const agentUrl = environment.AgentResource;
const afficherCodeUrl = environment.afficherCodeResource;
const genererCodeUrl =  environment.genererCodeResource;
const affiliationUrl = environment.changeAffiliationResource;
const verifierUrl = environment.verifierAffiliationResource;
const rejeterFonctionnaireUrl = environment.rejeterFonctionnaireResource;
const changePasswordUrl = environment.changePassword;

const resourceUrlAgent=environment.mesAgentsResource;
// const rejeterFonctionnaireUrl = environment.rejeterFonctionnaireResource;

@Injectable({
  providedIn: 'root'
})
export class FonctionnaireService {

  constructor(private http:HttpClient) { }
  create(fonctionnaire: IFonctionnaire): Observable<EntityResponseType> {
    return this.http.post<IFonctionnaire>(`${fonctionnaireUrl}/add`, fonctionnaire, { observe: 'response' });
  }

  update(fonctionnaire: IFonctionnaire): Observable<EntityResponseType> {
    return this.http.put<IFonctionnaire>(`${fonctionnaireUrl}/update`, fonctionnaire, { observe: 'response' });
  }

  updateAcc(request: Fonctionnaire): Observable<Fonctionnaire> {
    return this.http.put(fonctionnaireUrl, request);
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http.get<IFonctionnaire>(`${fonctionnaireUrl}/view/${id}`, { observe: 'response' });
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
     return this.http.get<IFonctionnaire[]>(`${fonctionnaireUrl}/view`, { params: options, observe: 'response' });
  }

  findAll(event?: LazyLoadEvent): Observable<EntityArrayResponseType> {
    return this.http.get<IFonctionnaire[]>(`${fonctionnaireUrl}/view/liste`, { observe: 'response' });
  }

  delete(id: number): Observable<HttpResponse<{}>> {
    return this.http.delete(`${fonctionnaireUrl}/delete/${id}`, { observe: 'response' });
  }

  afficherCodeAffiliation(): Observable<IFonctionnaire> {
    return this.http.get(`${afficherCodeUrl}`, {});
  }

  genererCodeAffiliation(): Observable<IFonctionnaire> {
    return this.http.post(`${genererCodeUrl}`, {});
  }

  changerAffiliation(oldCodeAffiliation: string, newCodeAffiliation: string,
    reference: string, motif: string): Observable<any> {
    return this.http.post(affiliationUrl,
    {oldCodeAffiliation, newCodeAffiliation, reference, motif});
  }
  
  VerifierAffiliation(code: string): Observable<any> {
    return this.http.get(`${verifierUrl}/${code}`);
  }

  getAll(event?: LazyLoadEvent): Observable<GetAllFonctionnaireResponse> {
    // const pagination = this.paginationService.extractPage(event);
    return this.http.get(`${fonctionnaireUrl}/view/liste`,{observe:'response'})  
    .pipe(map(response => {
        let fonctionnaireResponse: GetAllFonctionnaireResponse = {
          fonctionnaires: response.body as Fonctionnaire[],
          fonctionnaire: undefined
        };

        return fonctionnaireResponse;
      }));
  }
  getAgent(matricule:string): Observable<GetAllFonctionnaireResponse> {
    
    return this.http.get(`${fonctionnaireUrl}/${matricule}`, { observe: 'response' })
    .pipe(map(response => {
        let fonctionnaireResponse: GetAllFonctionnaireResponse = {
          fonctionnaires: response.body as Fonctionnaire[],
          fonctionnaire: response.body as Fonctionnaire
        };
        return fonctionnaireResponse;
      }));
  }

  

  getAllFonctionnaire(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<Fonctionnaire[]>(`${fonctionnaireUrl}/view/liste`,{ params: options, observe: 'response' });
  }


  // getAllAgent(): Observable<GetAllFonctionnaireResponse> {
  //   return this.http.get(resourceUrlAgent,{observe:'response'})  
  //   .pipe(map(response => {
  //       let fonctionnaireResponse: GetAllFonctionnaireResponse = {
  //         fonctionnaires: response.body as Fonctionnaire[],

  //       };

  //       return fonctionnaireResponse;
  //     }));
  // }

  rejeterFonctionnaire(request: Fonctionnaire,matricule:string): Observable<Fonctionnaire> {
    return this.http.put(rejeterFonctionnaireUrl+matricule, request);
  }

  getFonctionnaireConnecte(matricule: string): Observable<IFonctionnaire> {
    return this.http.get(`${fonctionnaireUrl}/${matricule}`);
  }

  addCollaborateur(matricule: string): Observable<IFonctionnaire> {
    return this.http.put<IFonctionnaire>(`${fonctionnaireUrl}/ajouter/${matricule}`, { observe: 'response' });
  }

 
  getSuperieurAgent(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<Fonctionnaire[]>(resourceUrlAgent,{ params: options, observe: 'response' });
  }

  changerPassword(request: ChangePasswordVo): Observable<ChangePasswordVo> {
    return this.http.post(changePasswordUrl,request);
  }




  getFonctionnaireByMatricule(matricule: string): Observable<IFonctionnaire> {
    return this.http.get<IFonctionnaire>(`${fonctionnaireUrl}/view/by-matricule/${matricule}`, { observe: 'response' })
      .pipe(
        map((response) => {
          if (response.body) {
            return response.body;
          } else {
            throw new Error("Aucun fonctionnaire trouvé avec ce matricule.");
          }
        })
      );
  }
  
 getFonctionnaireByMatricules(matricule: string): Observable<IFonctionnaire> {
  return this.http.get<IFonctionnaire>(`${agentUrl}/view/by-matricule/${matricule}`);
}



listAgentsPagination(req?: any): Observable<EntityArrayResponseType> {
  console.log('Requête envoyée au backend :', req); // 👀
  return this.http.get<IFonctionnaire[]>(`${fonctionnaireUrl}/view/liste-page`, { params: req, observe: 'response' });
}



 //fonctionalites agent-emploi
 createEmploi(emploi: IAgentEmploi): Observable<AgentEmploiResponseType> {
  return this.http.post<IAgentEmploi>(
    `${fonctionnaireUrl}/emplois/add`,
    emploi,
    { observe: 'response' }
  );
}

updateEmploi(emploi: IAgentEmploi): Observable<AgentEmploiResponseType> {
  return this.http.put<IAgentEmploi>(
    `${fonctionnaireUrl}/emplois/update`,
    emploi,
    { observe: 'response' }
  );
}

findEmploisByAgent(agentId: number): Observable<AgentEmploiArrayResponseType> {
  return this.http.get<IAgentEmploi[]>(
    `${fonctionnaireUrl}/${agentId}/emplois/view/liste`,
    { observe: 'response' }
  );
}

deleteEmploi(id: number): Observable<HttpResponse<{}>> {
  return this.http.delete(
    `${fonctionnaireUrl}/emplois/delete/${id}`,
    { observe: 'response' }
  );
}

//fonctionalites agent-fonction
createFonction(fonction: IAgentFonction): Observable<AgentFonctionResponseType> {
  return this.http.post<IAgentFonction>(
    `${fonctionnaireUrl}/fonctions/add`,
    fonction,
    { observe: 'response' }
  );
}

updateFonction(fonction: IAgentFonction): Observable<AgentFonctionResponseType> {
  return this.http.put<IAgentFonction>(
    `${fonctionnaireUrl}/fonctions/update`,
    fonction,
    { observe: 'response' }
  );
}

findFonctionsByAgent(agentId: number): Observable<AgentFonctionArrayResponseType> {
  return this.http.get<IAgentFonction[]>(
    `${fonctionnaireUrl}/${agentId}/fonctions/view/liste`,
    { observe: 'response' }
  );
}

deleteFonction(id: number): Observable<HttpResponse<{}>> {
  return this.http.delete(
    `${fonctionnaireUrl}/fonctions/delete/${id}`,
    { observe: 'response' }
  );
}
//fonctionalites affectation

createAffectation(affectation: IAffectation): Observable<AffectationResponseType> {
  return this.http.post<IAffectation>(
    `${fonctionnaireUrl}/affectations/add`,
    affectation,
    { observe: 'response' }
  );
}

updateAffectation(affectation: IAffectation): Observable<AffectationResponseType> {
  return this.http.put<IAffectation>(
    `${fonctionnaireUrl}/affectations/update`,
    affectation,
    { observe: 'response' }
  );
}

findAffectationsByAgent(agentId: number): Observable<AffectationArrayResponseType> {
  return this.http.get<IAffectation[]>(
    `${fonctionnaireUrl}/${agentId}/affectations/view/liste`,
    { observe: 'response' }
  );
}

deleteAffectation(id: number): Observable<HttpResponse<{}>> {
  return this.http.delete(
    `${fonctionnaireUrl}/affectations/delete/${id}`,
    { observe: 'response' }
  );
}

}