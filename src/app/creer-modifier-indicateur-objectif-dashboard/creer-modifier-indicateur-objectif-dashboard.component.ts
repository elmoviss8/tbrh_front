import { Component, Input } from '@angular/core';
import { IObjectif } from '../shared/model/objectif';
import { IIndicateur } from '../shared/model/indicateur';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { IndicateurService } from '../shared/service/indicateur.service';

@Component({
  selector: 'app-creer-modifier-indicateur-objectif-dashboard',
  templateUrl: './creer-modifier-indicateur-objectif-dashboard.component.html',
  styleUrls: ['./creer-modifier-indicateur-objectif-dashboard.component.scss']
})
export class CreerModifierIndicateurObjectifDashboardComponent {
 @Input() objectif!: IObjectif;
  indicateur: IIndicateur = {};
  isDialogOpInProgress: boolean = false;
  message: { severity: string; summary: string; detail?: string } | null = null;


  constructor(
    private dialogRef: DynamicDialogRef,
    private indicateurService: IndicateurService,
    private dynamicDialog: DynamicDialogConfig
  ) {}

  save() {
    this.isDialogOpInProgress = true;

    const callbackError = (err: any) => {
      this.isDialogOpInProgress = false;
      this.message = {
        severity: 'error',
        summary: err?.error?.message || 'Erreur lors de l’opération',
        detail: ''
      };
    };

    // On associe automatiquement l'indicateur à l'objectif
    this.indicateur.objectif = { id: this.objectif.id };

    if (this.indicateur.id) {
      this.indicateurService.update(this.indicateur).subscribe({
        next: res => {
          this.isDialogOpInProgress = false;
          this.dialogRef.close(res.body);
        },
        error: callbackError
      });
    } else {
      this.indicateurService.create(this.indicateur).subscribe({
        next: res => {
          this.isDialogOpInProgress = false;
          this.dialogRef.close(res.body);
        },
        error: callbackError
      });
    }
  }

  cancel() {
    this.dialogRef.close();
  }
}
