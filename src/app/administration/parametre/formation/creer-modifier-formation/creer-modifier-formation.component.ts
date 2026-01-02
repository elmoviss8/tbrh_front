import { HttpErrorResponse } from '@angular/common/http';
import { Component, Input, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { cloneDeep } from 'lodash';
import { ConfirmationService, Message } from 'primeng/api';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { Formation, IFormation } from 'src/app/shared/model/formation';
import { FormationService } from 'src/app/shared/service/formation.service';

@Component({
  selector: 'app-creer-modifier-formation',
  templateUrl: './creer-modifier-formation.component.html',
  styleUrls: ['./creer-modifier-formation.component.scss']
})
export class CreerModifierFormationComponent {


  
     @ViewChild('dtf') form!: NgForm;
      formation: IFormation = new Formation();
      @Input() data: IFormation = new Formation();
      //indicateurs: IDomaine[]=[];
     // parents: ICategorie[]=[];
      error: string | undefined;
      showDialog = false;
      isDialogOpInProgress!: boolean;
      message: any;
      dialogErrorMessage: any;
      timeoutHandle: any;
      isOpInProgress!: boolean;
    
      constructor(
        private formationService: FormationService,
        private dialogRef: DynamicDialogRef,
        private dynamicDialog: DynamicDialogConfig,
        private confirmationService: ConfirmationService
      ) { }
    
      ngOnInit(): void {
    
        if (this.dynamicDialog.data) {
          this.formation = cloneDeep(this.dynamicDialog.data);
        }
    
      }
    
    /*  loadMinistere(event?: LazyLoadEvent) {
        this.ministereService.findAll().subscribe(response => {
          this.parents = response.body!;
        }, error => {
          this.message = { severity: 'error', summary: error.error };
          console.error(JSON.stringify(error));
        });
      }*/
      clear(): void {
        this.form.resetForm();
        this.dialogRef.close();
        this.dialogRef.destroy();
      }
      isEditing() {
        return !!this.formation.id;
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
        if (this.formation) {
          if (this.formation.id) {
            this.formationService.update(this.formation).subscribe(
              {
                next: (response) => {
                  this.dialogRef.close(response);
                  this.dialogRef.destroy();
                  this.showMessage({ severity: 'success', summary: 'Formation modifiée avec succès' });
    
                },
                error: (error) => {
                  console.error("error" + JSON.stringify(error));
                  this.isOpInProgress = false;
                  this.showMessage({ severity: 'error', summary: error.error.message });
    
                }
              });
          } else {
            this.formationService.create(this.formation).subscribe({
              next: (response) => {
                this.dialogRef.close(response);
                this.dialogRef.destroy();
                this.showMessage({
                  severity: 'success',
                  summary: 'Domaine creer avec succès',
                });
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
      statutOptions = [
        { label: 'Planifiée', value: 'PLANIFIEE' },
        { label: 'En cours', value: 'EN_COURS' },
        { label: 'Terminée', value: 'TERMINEE' },
        { label: 'Annulée', value: 'ANNULEE' }
      ];

formateurOptions = [
  { label: 'Interne', value: 'INTERNE' },
  { label: 'Externe', value: 'EXTERNE' }
];

}
