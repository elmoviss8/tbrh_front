import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { LayoutService } from 'src/app/layout/service/app.layout.service';
import { DashbordService } from '../shared/service/dashbord.service';
import { Table } from 'primeng/table';
import { IStatistiqueDTO, StatistiqueDTO } from '../shared/model/statistique-dto';
import { StatistiqueDTOService } from '../shared/service/statistique.service';
import { Dashboard, IDashboard } from '../shared/model/dashboard';
import { environment } from 'src/environments/environment';
import { CURRENT_PAGE, MAX_SIZE_PAGE } from '../shared/constants/pagination.constants';
import { DashboardService } from '../shared/service/dashboard.service';
import { ActivatedRoute, Router } from '@angular/router';
import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { ConfirmationService, Message } from 'primeng/api';
import { CreerModifierDashboardAdministrationComponent } from './parametre/creer-modifier-dashboard-administration/creer-modifier-dashboard-administration.component';
import { DetailsDashboardAdministrationComponent } from './parametre/details-dashboard-administration/details-dashboard-administration.component';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-dashboard-administration',
  templateUrl: './dashboard-administration.component.html',
  styleUrls: ['./dashboard-administration.component.scss']
})
export class DashboardAdministrationComponent implements OnInit, OnDestroy {
 routeData: Subscription | undefined;
  FonctionListSubscription: Subscription | undefined;
  dashboards: IDashboard[] = [];
  //objectifs: IObjectif[]=[];
  dashboard: IDashboard = new Dashboard();
  timeoutHandle: any;
  totalRecords: number = 0;
  recordsPerPage = environment.recordsPerPage;
  enableBtnInfo = true;
  enableBtnEdit = true;
  enableBtnDelete=true;
  enableCreate = true;
  isLoading!: boolean;
  isOpInProgress!: boolean;
  isDialogOpInProgress!: boolean;
  showDialog = false;
  regionDetail: boolean=false;
  message: any;
  dialogErrorMessage: any;
  page = CURRENT_PAGE;
  previousPage?: number;
  maxSize = MAX_SIZE_PAGE;
  //itemsPerPage = ITEMS_PER_PAGE2;
  predicate!: string;
  ascending!: boolean;
  reverse: any;
  filtreLibelle: string | undefined;

   ngOnInit(): void { 
        this.activatedRoute.data.subscribe(
          () => {
            this.loadAll();
          }
        );
      }

       constructor(
          private dashboardService: DashboardService,
       //    private objectifService: ObjectifService,
          private activatedRoute: ActivatedRoute,
          private dialogService: DialogService,
          private dialogRef: DynamicDialogRef,
          private router: Router,
          private confirmationService: ConfirmationService
          ){}




          ngOnDestroy(): void {
        if (this.routeData) {
          this.routeData.unsubscribe();
          if (this.FonctionListSubscription) {
            this.FonctionListSubscription.unsubscribe();
          }
        }
      }
      

       filtrer(): void {
              this.loadAll();
            }
          
            resetFilter(): void {
              this.filtreLibelle = undefined;
              this.filtrer();
            }
      
            loadPage(event:any): void {
              if(event){
                this.page = event.first/event.rows + 1; 
                this.recordsPerPage = event.rows;
              }
              this.transition();
            }
          
            transition(): void {
              this.router.navigate(['./'], {
                relativeTo: this.activatedRoute.parent,
                queryParams: {
                  page: this.page,
                  sort: this.predicate + ',' + (this.reverse ? 'asc' : 'desc'),
                },
              });
              this.loadAll();
            }
      
            loadAll(): void {



              console.log ("=============LOAD DES DASHBOARD=======================")
              const req = this.buildReq();
              this.dashboardService.query(req).subscribe(result => {
                if (result && result.body) {
                  this.totalRecords = Number(result.headers.get('X-Total-Count'));
                  this.dashboards = result.body || [];
                }
              });
            }
            
            /*  loadObjectif(): void {
              const req = this.buildReq();
              this.indicateurService.findAll().subscribe(result => {
                if (result && result.body) {
                  this.totalRecords = Number(result.headers.get('X-Total-Count'));
                  this.objectifs= result.body || [];
                }
              });
            } */
              


            sortMethod(): string[] {
              this.predicate = 'id';
              this.reverse = true;
              const result = [this.predicate + ',' + (this.reverse ? 'asc' : 'desc')];
              return result;
            }
      
            buildReq(): any {
              let req = {
                page: this.page -1,
                size: this.recordsPerPage,
                sort: this.sortMethod(),
              };
              let obj : any;
              if (this.filtreLibelle) {
                obj = {};
                obj['libelle.contains'] = this.filtreLibelle;
                req = Object.assign({}, req, obj);
              }
              return req;
            }
      
      
            /** Permet d'afficher un modal pour l'ajout */
            openModalCreate(): void {
              this.dialogService.open(CreerModifierDashboardAdministrationComponent,
                {
                  header: 'Ajouter un dashboard',
                  width: '60%',
                  contentStyle: { overflow: 'auto', },
                  baseZIndex: 10000,
                  maximizable: true,
                  closable: true,
                }
              ).onClose.subscribe(result => {
                if(result) {
                this.dashboards.push(result.body);
                this.isDialogOpInProgress = false;
                this.showMessage({ severity: 'success', summary: 'Fonction creer avec succès' });
                }
              });
            }
      
            /** Permet d'afficher un modal pour la modification */
            openModalEdit(dashboard: IDashboard): void {
              this.dialogService.open(CreerModifierDashboardAdministrationComponent,
                {
                  header: 'Modifier un dashboard',
                  width: '60%',
                  contentStyle: { overflow: 'auto' },
                  baseZIndex: 10000,
                  maximizable: true,
                  closable: true,
                  data: dashboard
                }).onClose.subscribe(result => {
                  if(result){
                    this.isDialogOpInProgress = false;
                    this.loadAll();
                    this.showMessage({ severity: 'success', summary: 'Fonction modifié avec succès' });
                  }
                 
                });
      
            }
      
            /** Permet d'afficher un modal pour voir les détails */
            openModalDetail(dashboard:IDashboard): void {
              this.dialogService.open(DetailsDashboardAdministrationComponent,
                {
                  header: 'Details  dashboard',
                  width: '60%',
                  contentStyle: { overflow: 'auto' },
                  baseZIndex: 10000,
                  maximizable: true,
                  data: dashboard
                });
            }
      
      
            // Suppression
            onDelete(dashboard: IDashboard) {
              this.confirmationService.confirm({
                message: 'Etes-vous sur de vouloir supprimer cet dashboard?',
                accept: () => {
                  this.delete(dashboard);
                }
              });
            }
      
            delete(selection: any) {
              this.isOpInProgress = true;
              this.dashboardService.delete(selection.id).subscribe(() => {
                this.dashboards = this.dashboards.filter(dashboard => dashboard.id !== selection.id);
                selection = null;
                this.isOpInProgress = false;
                this.totalRecords--;
                this.showMessage({
                  severity: 'success',
                  summary: 'Indicateur supprimé avec succès',
                });
              }, (error) => {
                console.error("commune " + JSON.stringify(error));
                this.isOpInProgress = false;
                this.showMessage({ severity: 'error', summary: error.error.message });
              });
            }
            // Errors
            handleError(error: HttpErrorResponse) {
              console.error(`Processing Error: ${JSON.stringify(error)}`);
              this.isDialogOpInProgress = false;
              this.dialogErrorMessage = error.error.title;
            }
            // Messages
      
            clearDialogMessages() {
              this.dialogErrorMessage = null;
            }
      
            showMessage(message: Message) {
              this.message = message;
              this.timeoutHandle = setTimeout(() => {
                this.message = null;
              }, 5000);
            }

}
