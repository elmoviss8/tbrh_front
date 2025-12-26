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
import { IStructure } from 'src/app/shared/model/structure';
import { DashboardService } from 'src/app/shared/service/dashboard.service';
import { DomaineService } from 'src/app/shared/service/domaine.service';
import { IndicateurService } from 'src/app/shared/service/indicateur.service';
import { ObjectifService } from 'src/app/shared/service/objectif.service';
import { StructureService } from 'src/app/shared/service/structure.service';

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
    structures: IStructure [] = [];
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
      private domaineService: DomaineService,
      private indicateurService: IndicateurService,
      private structureService: StructureService,
      private dialogRef: DynamicDialogRef,
      private dynamicDialog: DynamicDialogConfig,
      private confirmationService: ConfirmationService
    ) { }
  
  ngOnInit(): void {

  if (this.dynamicDialog.data) {
    this.dashboard = cloneDeep(this.dynamicDialog.data);

    if (this.dashboard.domaineId) {
      this.loadObjectifsByDomaine(this.dashboard.domaineId);
    }

    if (this.dashboard.objectifId) {
      this.loadIndicateursByObjectif(this.dashboard.objectifId);
    }
  }

  this.loadDomaine();
  this.loadStructures();
}

  /*  loadMinistere(event?: LazyLoadEvent) {
      this.ministereService.findAll().subscribe(response => {
        this.parents = response.body!;
      }, error => {
        this.message = { severity: 'error', summary: error.error };
        console.error(JSON.stringify(error));
      });
    }*/

loadStructures(): void {
  console.log('================ LOAD STRUCTURES ================');

  this.structureService.findAll().subscribe({
    next: (response) => {
      this.structures = response.body || [];
      console.log('==== STRUCTURES CHARGÉES ======', this.structures);
    },
    error: (error: HttpErrorResponse) => {
      console.error('Erreur chargement structures:', error);
      this.showMessage({
        severity: 'error',
        summary: 'Impossible de charger les structures'
      });
    }
  });
}

onStructureChange(structureId: number): void {
  this.dashboard.structureId = structureId;
}



        loadDomaine(): void {
        console.log("===========================LOADDOMAINE==================")
    this.domaineService.findAll().subscribe({
      next: (response) => {
        this.domaines = response.body || [];

    console.log("====DOMAINES CHARGEES======",this.domaines)

      },
      error: (error: HttpErrorResponse) => {
        console.error('Erreur chargement domaines:', error);
        this.showMessage({ severity: 'error', summary: 'Impossible de charger les domaines' });
      }
    });
  }

      
   loadObjectifsByDomaine(domaineId: number): void {
  if (!domaineId) {
    this.objectifs = [];
    return;
  }

  console.log('================ LOAD OBJECTIFS BY DOMAINE ================');

  this.objectifService.findAllByDomaine(domaineId).subscribe({
    next: (response) => {
      this.objectifs = response.body || [];
      console.log('==== OBJECTIFS CHARGÉS ======', this.objectifs);
    },
    error: (error: HttpErrorResponse) => {
      console.error('Erreur chargement objectifs:', error);
      this.showMessage({
        severity: 'error',
        summary: 'Impossible de charger les objectifs du domaine'
      });
    }
  });
}






onObjectifChange(objectifId: number): void {
  this.dashboard.indicateurId = undefined;
  this.loadIndicateursByObjectif(objectifId);
}


loadIndicateursByObjectif(objectifId: number): void {
  if (!objectifId) {
    this.indicateurs = [];
    return;
  }

  console.log('================ LOAD INDICATEURS BY OBJECTIF ================');

  this.indicateurService.findAllByObjectif(objectifId).subscribe({
    next: (response) => {
      this.indicateurs = response.body || [];
      console.log('==== INDICATEURS CHARGÉS ======', this.indicateurs);
    },
    error: (error: HttpErrorResponse) => {
      console.error('Erreur chargement indicateurs:', error);
      this.showMessage({
        severity: 'error',
        summary: 'Impossible de charger les indicateurs de l’objectif'
      });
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
