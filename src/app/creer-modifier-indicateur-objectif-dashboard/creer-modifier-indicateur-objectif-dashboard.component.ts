import { Component, Input, OnInit } from '@angular/core';
import { IObjectif } from '../shared/model/objectif';
import { IIndicateur } from '../shared/model/indicateur';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { IndicateurService } from '../shared/service/indicateur.service';
import { DashboardService } from '../shared/service/dashboard.service';
import { Message, MessageService } from 'primeng/api';

@Component({
  selector: 'app-creer-modifier-indicateur-objectif-dashboard',
  templateUrl: './creer-modifier-indicateur-objectif-dashboard.component.html',
  styleUrls: ['./creer-modifier-indicateur-objectif-dashboard.component.scss']
})
export class CreerModifierIndicateurObjectifDashboardComponent implements OnInit {

  @Input() objectif!: IObjectif;

  indicateurs: IIndicateur[] = [];
  selectedIndicateurId?: number;
  dashboardId!: number;

  isDialogOpInProgress = false;
  message: Message | null = null;

  constructor(
    private dialogRef: DynamicDialogRef,
    private indicateurService: IndicateurService,
    private dashboardService: DashboardService,
    private dynamicDialog: DynamicDialogConfig,
    private messageService: MessageService
  ) {}

 ngOnInit(): void {
  // Récupération de l'objectif
  if (this.dynamicDialog.data?.objectif) {
    this.objectif = this.dynamicDialog.data.objectif;
  }

  // Récupération du dashboardId
  if (this.dynamicDialog.data?.dashboardId) {
    this.dashboardId = this.dynamicDialog.data.dashboardId;
  } else {
    console.error('Dashboard ID manquant');
  }

  if (this.objectif?.id) {
    this.loadIndicateursByObjectif(this.objectif.id);
  }
}


  loadIndicateursByObjectif(objectifId: number): void {
    this.indicateurService.findAllByObjectif(objectifId).subscribe({
      next: res => {
        this.indicateurs = res.body || [];
      },
      error: err => {
        console.error(err);
        this.message = {
          severity: 'error',
          summary: 'Erreur lors du chargement des indicateurs'
        };
      }
    });
  }

  save(): void {
    if (!this.selectedIndicateurId) {
      this.message = {
        severity: 'warn',
        summary: 'Veuillez sélectionner un indicateur'
      };
      return;
    }

    if (!this.dashboardId || !this.objectif?.domaine?.id || !this.objectif?.id) {
      this.message = {
        severity: 'error',
        summary: 'Données manquantes pour l’envoi'
      };
      return;
    }

    this.isDialogOpInProgress = true;

    const payload = {
      idDashboard: this.dashboardId,
      idDomaine: this.objectif.domaine.id,
      idObjectif: this.objectif.id,
      idIndicateur: this.selectedIndicateurId
    };

    this.dashboardService.ajoutIndicateur(payload).subscribe({
      next: res => {
        this.isDialogOpInProgress = false;
        this.dialogRef.close(res.body);
      },
      error: err => {
        this.isDialogOpInProgress = false;

        const backendMessage =
          err?.error?.message ||
          err?.error?.error ||
          'Erreur lors de l’ajout de l’indicateur';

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
