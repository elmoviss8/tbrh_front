import { HttpErrorResponse } from '@angular/common/http';
import { Component, Input, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { cloneDeep } from 'lodash';
import { ConfirmationService, Message } from 'primeng/api';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { Dashboard, IDashboard } from 'src/app/shared/model/dashboard';
import { IDomaine } from 'src/app/shared/model/domaine';
import { IIndicateur } from 'src/app/shared/model/indicateur';
import { IObjectif } from 'src/app/shared/model/objectif';
import { DashboardService } from 'src/app/shared/service/dashboard.service';
import { ObjectifService } from 'src/app/shared/service/objectif.service';

@Component({
  selector: 'app-creer-modifier-dashboard-administration',
  templateUrl: './creer-modifier-dashboard-administration.component.html',
  styleUrls: ['./creer-modifier-dashboard-administration.component.scss']
})
export class CreerModifierDashboardAdministrationComponent {


   @ViewChild('dtf') form!: NgForm;
    dashboard: IDashboard = new Dashboard();
    @Input() data: IDashboard = new Dashboard();
    dashboards: IDashboard[]=[];
    objectifs: IObjectif []=[];
    domaines: IDomaine [] = [];
    indicateurs: IIndicateur [] = [];
   // parents: ICategorie[]=[];
    error: string | undefined;
    showDialog = false;
    isDialogOpInProgress!: boolean;
    message: any;
    dialogErrorMessage: any;
    timeoutHandle: any;
    isOpInProgress!: boolean;
  
    constructor(
      private dashboardService: DashboardService,
      private objectifService: ObjectifService,
      private dialogRef: DynamicDialogRef,
      private dynamicDialog: DynamicDialogConfig,
      private confirmationService: ConfirmationService
    ) { }
  
    ngOnInit(): void {
  
      if (this.dynamicDialog.data) {
        this.dashboard = cloneDeep(this.dynamicDialog.data);
       //  this.dashboard.objectifId = this.dashboard.objectif?.id;
      }
    //  this.loadObjectifs();
  
    }
  
  /*  loadMinistere(event?: LazyLoadEvent) {
      this.ministereService.findAll().subscribe(response => {
        this.parents = response.body!;
      }, error => {
        this.message = { severity: 'error', summary: error.error };
        console.error(JSON.stringify(error));
      });
    }*/

      
      loadObjectifs(): void {
        console.log("===========================LOADOBJECT==================")
    this.objectifService.findAll().subscribe({
      next: (response) => {
        this.objectifs = response.body || [];
      },
      error: (error: HttpErrorResponse) => {
        console.error('Erreur chargement domaines:', error);
        this.showMessage({ severity: 'error', summary: 'Impossible de charger les domaines' });
      }
    });
  }
    clear(): void {
      this.form.resetForm();
      this.dialogRef.close();
      this.dialogRef.destroy();
    }
    isEditing() {
      return !!this.dashboard.id;
    }
  
    clearDialogMessages() {
      this.dialogErrorMessage = null;
    }
    // Errors
    handleError(error: HttpErrorResponse) {
      console.error(`Processing Error: ${JSON.stringify(error)}`);
      this.isDialogOpInProgress = false;
      this.dialogErrorMessage = error.error.title;
    }
  
    showMessage(message: Message) {
      this.message = message;
      this.timeoutHandle = setTimeout(() => {
        this.message = null;
      }, 5000);
    }
   saveEntity(): void {
    
  this.clearDialogMessages();
  this.isDialogOpInProgress = true;

  if (this.dashboard) {
    // Reconstruire l'objet objectif à partir de objectifId
    if (this.dashboard.id) {
     // this.dashboard.objectif = this.objectifs.find(o => o.id === this.dashboard.objectifId);
    }

    if (this.dashboard.id) {
      // Modification
      this.dashboardService.update(this.dashboard).subscribe({
        next: (response) => {
          this.dialogRef.close(response);
          this.dialogRef.destroy();
          this.showMessage({ severity: 'success', summary: 'Dashboard modifié avec succès' });
        },
        error: (error) => {
          console.error("error" + JSON.stringify(error));
          this.isOpInProgress = false;
          this.showMessage({ severity: 'error', summary: error.error.message });
        }
      });
    } else {
      // Création
      this.dashboardService.create(this.dashboard).subscribe({
        next: (response) => {
          this.dialogRef.close(response);
          this.dialogRef.destroy();
          this.showMessage({ severity: 'success', summary: 'Dashboard créé avec succès' });
        },
        error: (error) => {
          console.error("error" + JSON.stringify(error));
          this.isOpInProgress = false;
          this.showMessage({ severity: 'error', summary: error.error.message });
        }
      });
    }
  }
}
}
