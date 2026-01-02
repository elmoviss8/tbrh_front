import { HttpErrorResponse } from '@angular/common/http';
import { Component, Input, ViewChild, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { cloneDeep } from 'lodash';
import { ConfirmationService, Message } from 'primeng/api';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { IAgent } from 'src/app/shared/model/agent';
import { Conge, IConge } from 'src/app/shared/model/conge';
import { TypeSanction } from 'src/app/shared/model/enumeration';
import { Fonction } from 'src/app/shared/model/fonction';
import { ISanction, Sanction } from 'src/app/shared/model/sanction';
import { AgentService } from 'src/app/shared/service/agent.service';
import { CongeService } from 'src/app/shared/service/conge.service';
import { SanctionService } from 'src/app/shared/service/sanction.service';

@Component({
  selector: 'app-creer-modifier-conge',
  templateUrl: './creer-modifier-conge.component.html',
  styleUrls: ['./creer-modifier-conge.component.scss']
})
export class CreerModifierCongeComponent implements OnInit {

  @ViewChild('dtf') form!: NgForm;

  conge: IConge = new Conge();
  agents: IAgent[] = []; // This should be populated with actual agent data
  @Input() data: IConge = new Conge();

  //typesConge = Object.values(TypeConge);

  isDialogOpInProgress!: boolean;
  isOpInProgress!: boolean;

  message: any;
  dialogErrorMessage: any;
  timeoutHandle: any;

  constructor(
    private congeService: CongeService,
    private agentService: AgentService,
    private dialogRef: DynamicDialogRef,
    private dynamicDialog: DynamicDialogConfig,
    private confirmationService: ConfirmationService
  ) {}

  ngOnInit(): void {
    if (this.dynamicDialog.data) {
      this.conge = cloneDeep(this.dynamicDialog.data);
    }
    this.loadAgents();
  }

  clear(): void {
    this.form.resetForm();
    this.dialogRef.close();
    this.dialogRef.destroy();
  }

  isEditing(): boolean {
    return !!this.conge.id;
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

  loadAgents(): void {
  this.agentService.listAgentsPagination().subscribe({
    next: (res) => {
      this.agents = res.body || [];
    },
    error: (err) => {
      console.error('Erreur chargement agents', err);
    }
  });
}


  saveEntity(): void {
    this.clearDialogMessages();
    this.isDialogOpInProgress = true;

    if (!this.conge) {
      return;
    }

    if (this.conge.id) {
      // UPDATE
      this.congeService.update(this.conge).subscribe({
        next: (response) => {
          this.dialogRef.close(response);
          this.dialogRef.destroy();
          this.showMessage({
            severity: 'success',
            summary: 'Congé modifiée avec succès'
          });
        },
        error: (error) => {
          this.isOpInProgress = false;
          this.showMessage({ severity: 'error', summary: error.error.message });
        }
      });
    } else {
      // CREATE
      this.congeService.create(this.conge).subscribe({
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
