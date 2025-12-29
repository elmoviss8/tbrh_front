import { Component, Input } from '@angular/core';
import { IDomaine } from '../shared/model/domaine';
import { IObjectif } from '../shared/model/objectif';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { ObjectifService } from '../shared/service/objectif.service';
import { Message } from 'primeng/api';

@Component({
  selector: 'app-creer-modifier-objectif-domaine-dashboard',
  templateUrl: './creer-modifier-objectif-domaine-dashboard.component.html',
  styleUrls: ['./creer-modifier-objectif-domaine-dashboard.component.scss']
})
export class CreerModifierObjectifDomaineDashboardComponent {
 @Input() domaine!: IDomaine;
  objectif: IObjectif = {};
  isDialogOpInProgress: boolean = false; // ✅ variable manquante
message: { severity: string; summary: string; detail?: string } | null = null;
 
 constructor(private dialogRef: DynamicDialogRef, private objectifService: ObjectifService,
             private dynamicDialog: DynamicDialogConfig
  ) {}


    save() {
    this.isDialogOpInProgress = true;

    const callbackError = (err: any) => {
      this.isDialogOpInProgress = false;
      // Toujours fournir une string pour severity et summary
    this.message = {
  severity: 'error', // string garanti
  summary: err?.error?.message || 'Erreur lors de l’opération',
  detail: ''
};

    };

    if (this.objectif.id) {
      this.objectifService.update(this.objectif).subscribe({
        next: res => {
          this.isDialogOpInProgress = false;
          this.dialogRef.close(res.body);
        },
        error: callbackError
      });
    } else {
      this.objectifService.create(this.objectif).subscribe({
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
