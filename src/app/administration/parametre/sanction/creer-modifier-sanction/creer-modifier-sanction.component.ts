import { HttpErrorResponse } from '@angular/common/http';
import { Component, Input, ViewChild, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { cloneDeep } from 'lodash';
import { ConfirmationService, Message } from 'primeng/api';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { TypeSanction } from 'src/app/shared/model/enumeration';
import { ISanction, Sanction } from 'src/app/shared/model/sanction';
import { SanctionService } from 'src/app/shared/service/sanction.service';

@Component({
  selector: 'app-creer-modifier-sanction',
  templateUrl: './creer-modifier-sanction.component.html',
  styleUrls: ['./creer-modifier-sanction.component.scss']
})
export class CreerModifierSanctionComponent implements OnInit {

  @ViewChild('dtf') form!: NgForm;

  sanction: ISanction = new Sanction();
  @Input() data: ISanction = new Sanction();

  typesSanction = Object.values(TypeSanction);

  isDialogOpInProgress!: boolean;
  isOpInProgress!: boolean;

  message: any;
  dialogErrorMessage: any;
  timeoutHandle: any;

  constructor(
    private sanctionService: SanctionService,
    private dialogRef: DynamicDialogRef,
    private dynamicDialog: DynamicDialogConfig,
    private confirmationService: ConfirmationService
  ) {}

  ngOnInit(): void {
    if (this.dynamicDialog.data) {
      this.sanction = cloneDeep(this.dynamicDialog.data);
    }
  }

  clear(): void {
    this.form.resetForm();
    this.dialogRef.close();
    this.dialogRef.destroy();
  }

  isEditing(): boolean {
    return !!this.sanction.id;
  }

  clearDialogMessages(): void {
    this.dialogErrorMessage = null;
  }

  handleError(error: HttpErrorResponse): void {
    console.error(`Processing Error: ${JSON.stringify(error)}`);
    this.isDialogOpInProgress = false;
    this.dialogErrorMessage = error.error?.message || 'Erreur interne';
  }

  showMessage(message: Message): void {
    this.message = message;
    this.timeoutHandle = setTimeout(() => {
      this.message = null;
    }, 5000);
  }

  saveEntity(): void {
    this.clearDialogMessages();
    this.isDialogOpInProgress = true;

    if (!this.sanction) {
      return;
    }

    if (this.sanction.id) {
      // UPDATE
      this.sanctionService.update(this.sanction).subscribe({
        next: (response) => {
          this.dialogRef.close(response);
          this.dialogRef.destroy();
          this.showMessage({
            severity: 'success',
            summary: 'Sanction modifiée avec succès'
          });
        },
        error: (error) => {
          this.isOpInProgress = false;
          this.showMessage({ severity: 'error', summary: error.error.message });
        }
      });
    } else {
      // CREATE
      this.sanctionService.create(this.sanction).subscribe({
        next: (response) => {
          this.dialogRef.close(response);
          this.dialogRef.destroy();
          this.showMessage({
            severity: 'success',
            summary: 'Sanction créée avec succès'
          });
        },
        error: (error) => {
          this.isOpInProgress = false;
          this.showMessage({ severity: 'error', summary: error.error.message });
        }
      });
    }
  }
}
