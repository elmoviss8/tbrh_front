import { Component, Input, OnInit } from '@angular/core';
import { IDomaine } from '../shared/model/domaine';
import { IObjectif } from '../shared/model/objectif';
import { IIndicateur } from '../shared/model/indicateur';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { ObjectifService } from '../shared/service/objectif.service';
import { IndicateurService } from '../shared/service/indicateur.service';
import { Message, MessageService } from 'primeng/api';
import { DashboardService } from '../shared/service/dashboard.service';

@Component({
  selector: 'app-creer-modifier-objectif-domaine-dashboard',
  templateUrl: './creer-modifier-objectif-domaine-dashboard.component.html',
  styleUrls: ['./creer-modifier-objectif-domaine-dashboard.component.scss']
})
export class CreerModifierObjectifDomaineDashboardComponent implements OnInit {

  @Input() domaine!: IDomaine;

  objectifs: IObjectif[] = [];
  indicateurs: IIndicateur[] = [];

  selectedObjectifId?: number;
  selectedIndicateurId?: number;
dashboardId!: number;
  isDialogOpInProgress = false;
  message: Message | null = null;

  constructor(
    private dialogRef: DynamicDialogRef,
    private dashboardService: DashboardService,
    private objectifService: ObjectifService,
    private indicateurService: IndicateurService,
    private dynamicDialog: DynamicDialogConfig,
     private messageService: MessageService
  ) {}

 

ngOnInit(): void {
  if (this.dynamicDialog.data?.domaine) {
    this.domaine = this.dynamicDialog.data.domaine;
  }

  if (this.dynamicDialog.data?.dashboard?.id) {
    this.dashboardId = this.dynamicDialog.data.dashboard.id;
  } else {
    console.error('Dashboard ID manquant');
  }

  if (this.domaine?.id) {
    this.loadObjectifsByDomaine(this.domaine.id);
  }
}


  loadObjectifsByDomaine(domaineId: number): void {
    this.objectifService.findAllByDomaine(domaineId).subscribe({
      next: res => {
        this.objectifs = res.body || [];
      },
      error: err => {
        console.error(err);
        this.message = {
          severity: 'error',
          summary: 'Erreur chargement objectifs'
        };
      }
    });
  }

  onObjectifChange(objectifId: number): void {
    this.selectedIndicateurId = undefined;
    this.indicateurs = [];

    if (!objectifId) return;

    this.indicateurService.findAllByObjectif(objectifId).subscribe({
      next: res => {
        this.indicateurs = res.body || [];
      },
      error: err => {
        console.error(err);
        this.message = {
          severity: 'error',
          summary: 'Erreur chargement indicateurs'
        };
      }
    });
  }

  save(): void {
  if (!this.selectedObjectifId || !this.selectedIndicateurId) {
    this.message = {
      severity: 'warn',
      summary: 'Veuillez sélectionner un objectif et un indicateur'
    };
    return;
  }

  this.isDialogOpInProgress = true;

  const payload = {
    idDashboard: this.dashboardId,
    idDomaine: this.domaine.id,
    idObjectif: this.selectedObjectifId,
    idIndicateur: this.selectedIndicateurId
  };

  this.dashboardService.ajoutObjectif(payload).subscribe({
    next: res => {
      this.isDialogOpInProgress = false;
      this.dialogRef.close(res.body);
    },
    error: err => {
      this.isDialogOpInProgress = false;

      const backendMessage =
        err?.error?.message ||
        err?.error?.error ||
        'Erreur lors de l’ajout de l’objectif';

      this.message = {
        severity: 'error',
        summary: backendMessage
      };
    }
  });
}



  cancel(): void {
    this.dialogRef.close();
  }
}
