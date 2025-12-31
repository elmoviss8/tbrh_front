import { Component, Input } from '@angular/core';
import { IDashboard } from '../shared/model/dashboard';
import { IDomaine } from '../shared/model/domaine';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { DomaineService } from '../shared/service/domaine.service';
import { DashboardService } from '../shared/service/dashboard.service';
import { IDashboardElementRequest } from '../shared/model/dashboard-element-request';
import { IObjectif } from '../shared/model/objectif';
import { IIndicateur } from '../shared/model/indicateur';
import { ObjectifService } from '../shared/service/objectif.service';
import { IndicateurService } from '../shared/service/indicateur.service';

@Component({
  selector: 'app-creer-modifier-domaine-dashboard',
  templateUrl: './creer-modifier-domaine-dashboard.component.html',
  styleUrls: ['./creer-modifier-domaine-dashboard.component.scss']
})
export class CreerModifierDomaineDashboardComponent {

  @Input() dashboard!: IDashboard;
  domaine: IDomaine = {};
  domaines: IDomaine[] = [];
  objectifs: IObjectif[] = [];
  indicateurs: IIndicateur[] = [];

  selectedDomaineId?: number;
  selectedObjectifId?: number;
  selectedIndicateurId?: number;

  isDialogOpInProgress: boolean = false;
  message: { severity: string; summary: string; detail?: string } | null = null;

  constructor(
    private dialogRef: DynamicDialogRef,
    private dashboardService: DashboardService,
    private domaineService: DomaineService,
    private objectifService: ObjectifService,
    private indicateurService: IndicateurService,
    private dynamicDialog: DynamicDialogConfig
  ) {}

  ngOnInit(): void {
    // Charger tous les domaines pour le dropdown
    this.domaineService.findAll().subscribe(res => {
      this.domaines = res.body || [];
    });

    // Charger le dashboard passé en data
    if (this.dynamicDialog.data?.dashboard) {
      this.dashboard = this.dynamicDialog.data.dashboard;
    }
  }

  // Lorsque le domaine change
  onDomaineChange(): void {
    this.selectedObjectifId = undefined;
    this.selectedIndicateurId = undefined;
    this.objectifs = [];
    this.indicateurs = [];

    if (this.selectedDomaineId) {
      this.objectifService.findAllByDomaine(this.selectedDomaineId).subscribe({
        next: res => this.objectifs = res.body || []
      });
    }
  }

  // Lorsque l'objectif change
  onObjectifChange(): void {
    this.selectedIndicateurId = undefined;
    this.indicateurs = [];

    if (this.selectedObjectifId) {
      this.indicateurService.findAllByObjectif(this.selectedObjectifId).subscribe({
        next: res => this.indicateurs = res.body || []
      });
    }
  }

  // Validation du formulaire
  isFormValid(): boolean {
    return !!(
      this.dashboard?.id &&
      this.selectedDomaineId &&
      this.selectedObjectifId &&
      this.selectedIndicateurId
    );
  }

  // Ajout de l'élément au dashboard
 addElement(): void {
  if (!this.isFormValid()) return;

  this.isDialogOpInProgress = true;

  const request: IDashboardElementRequest = {
    idDashboard: this.dashboard.id!,
    idDomaine: this.selectedDomaineId!,
    idObjectif: this.selectedObjectifId!,
    idIndicateur: this.selectedIndicateurId!
  };

  this.dashboardService.ajoutDomaine(request).subscribe({
    next: res => {
      this.isDialogOpInProgress = false;
      this.dashboard = res.body!;
      
      // 🔹 Important : on renvoie le dashboard mis à jour au parent
      this.dialogRef.close(this.dashboard);

      this.message = { severity: 'success', summary: 'Élément ajouté avec succès' };
    },
    error: err => {
      this.isDialogOpInProgress = false;
      this.message = { severity: 'error', summary: 'Erreur lors de l’ajout' };
    }
  });
}


  // Annuler et fermer le dialog
  cancel(): void {
    this.dialogRef.close();
  }
}
