import { Component, Input } from '@angular/core';
import { cloneDeep } from 'lodash';
import { DialogService, DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { CreerModifierDomaineDashboardComponent } from 'src/app/creer-modifier-domaine-dashboard/creer-modifier-domaine-dashboard.component';
import { CreerModifierIndicateurObjectifDashboardComponent } from 'src/app/creer-modifier-indicateur-objectif-dashboard/creer-modifier-indicateur-objectif-dashboard.component';
import { CreerModifierObjectifDomaineDashboardComponent } from 'src/app/creer-modifier-objectif-domaine-dashboard/creer-modifier-objectif-domaine-dashboard.component';
import { Dashboard, IDashboard } from 'src/app/shared/model/dashboard';
import { IDomaine } from 'src/app/shared/model/domaine';
import { IIndicateur } from 'src/app/shared/model/indicateur';
import { IObjectif } from 'src/app/shared/model/objectif';
import { DomaineService } from 'src/app/shared/service/domaine.service';
import { IndicateurService } from 'src/app/shared/service/indicateur.service';
import { ObjectifService } from 'src/app/shared/service/objectif.service';

@Component({
  selector: 'app-details-dashboard-administration',
  templateUrl: './details-dashboard-administration.component.html',
  styleUrls: ['./details-dashboard-administration.component.scss']
})
export class DetailsDashboardAdministrationComponent {
  ref!: DynamicDialogRef;
dashboard: IDashboard = new Dashboard();
  @Input() data: IDashboard = new Dashboard();

  constructor(
    private dialogRef: DynamicDialogRef,
    private dynamicDialog:  DynamicDialogConfig,
    private domaineService: DomaineService,
    private objectifService: ObjectifService,
    private indicateurService: IndicateurService,
    private dialogService: DialogService
) {}

  ngOnInit(): void {
    if (this.dynamicDialog.data) {
      this.dashboard = cloneDeep(this.dynamicDialog.data);
    }
        if (this.dashboard.id) {
      this.loadDomainesByDashboard(this.dashboard.id);
      this.loadObjectifsByDashboard(this.dashboard.id);
      this.loadIndicateursByObjectif(this.dashboard.id);

            
    }
    }

    clear(): void {
      this.dialogRef.close();
      this.dialogRef.destroy();
  }
  ////////////////////////////////////////////////////////////////////


  viewDomaine(d: IDomaine) {
  console.log('Voir domaine', d);
}

editDomaine(d: IDomaine) {
  console.log('Modifier domaine', d);
}

deleteDomaine(d: IDomaine) {
  console.log('Supprimer domaine', d);
}

viewObjectif(o: IObjectif) {
  console.log('Voir objectif', o);
}

editObjectif(o: IObjectif) {
  console.log('Modifier objectif', o);
}

deleteObjectif(o: IObjectif) {
  console.log('Supprimer objectif', o);
}

viewIndicateur(i: IIndicateur) {
  console.log('Voir indicateur', i);
}

editIndicateur(i: IIndicateur) {
  console.log('Modifier indicateur', i);
}

deleteIndicateur(i: IIndicateur) {
  console.log('Supprimer indicateur', i);
}

///////////////////////////////////////////////////////////////////////////////


loadDomainesByDashboard(dashboardId: number): void {
  console.log('=== LOAD DOMAINES BY DASHBOARD ===');

  this.domaineService.findAllByDashboard(dashboardId).subscribe({
    next: (response) => {
      this.dashboard.domaines = response.body || [];
      console.log('Domaines chargés :', this.dashboard.domaines);
    },
    error: (error) => {
      console.error('Erreur chargement domaines:', error);
    }
  });
}
//////////////////////////////////////////////////////////////////////////////////
loadObjectifsByDashboard(dashboardId: number): void {
  console.log('=== LOAD OBJECTIFS BY DASHBOARD ===');

  this.objectifService.findAllByDashboard(dashboardId).subscribe({
    next: (response) => {
      this.dashboard.objectifs = response.body || [];
      console.log('Objectifs chargés :', this.dashboard.objectifs);
    },
    error: (error) => {
      console.error('Erreur chargement objectifs:', error);
    }
  });
}

///////////////////////////////////////////////////////////////////////////
loadIndicateursByObjectif(objectifId: number): void {
  console.log('=== LOAD INDICATEURS BY OBJECTIF ===',objectifId);

  this.indicateurService.findAllByDashboard(objectifId).subscribe({
    next: (response) => {

      console.log('responses chargés :', response.body);

      this.dashboard.indicateurs = response.body || [];
      console.log('Indicateurs chargés :', this.dashboard.indicateurs);
    },
    error: (error) => {
      console.error('Erreur chargement indicateurs:', error);
    }
  });
}

/////////////////////////////////////////////////////////////////

 addObjectif(domaine: IDomaine) {
  const ref = this.dialogService.open(
    CreerModifierObjectifDomaineDashboardComponent,
    {
      header: 'Ajouter Objectif',
      width: '500px',
      data: {
        domaine: domaine,
        dashboard: this.dashboard   // 🔥 OBLIGATOIRE
      }
    }
  );

  ref.onClose.subscribe((updatedDashboard) => {
    if (updatedDashboard) {
      this.dashboard = updatedDashboard;
      this.loadDomainesByDashboard(this.dashboard.id!);
      this.loadObjectifsByDashboard(this.dashboard.id!);
    }
  });
}


/////////////////////////////////////////////////////////////////////////

addIndicateur(objectif: IObjectif) {
  const ref: DynamicDialogRef = this.dialogService.open(CreerModifierIndicateurObjectifDashboardComponent, {
    header: 'Ajouter un indicateur',
    width: '400px',
    data: {
      dashboardId: this.dashboard.id,
      objectif: objectif
    }
  });

  ref.onClose.subscribe((result: IIndicateur) => {
    if (result) {
      // Mettre à jour la liste des indicateurs de l'objectif si nécessaire
      console.log('Indicateur ajouté:', result);
    }
  });
}



addDomaine() {
  const ref: DynamicDialogRef = this.dialogService.open(CreerModifierDomaineDashboardComponent, {
    header: 'Ajouter un domaine',
    width: '400px',
    data: { dashboard: this.dashboard }
  });

  ref.onClose.subscribe((updatedDashboard: IDashboard) => {
    if (updatedDashboard) {
      // 🔹 On met à jour les listes du composant parent
      this.dashboard.domaines = updatedDashboard.domaines || [];
      this.dashboard.objectifs = updatedDashboard.objectifs || [];
      this.dashboard.indicateurs = updatedDashboard.indicateurs || [];
      console.log('Domaines mis à jour :', this.dashboard.domaines);
    }
  });
}




}
