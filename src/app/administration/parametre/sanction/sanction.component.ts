import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ConfirmationService, Message } from 'primeng/api';
import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { Subscription } from 'rxjs';
import { CURRENT_PAGE, MAX_SIZE_PAGE } from 'src/app/shared/constants/pagination.constants';
import { SanctionService } from 'src/app/shared/service/sanction.service';
import { environment } from 'src/environments/environment';
import { HttpErrorResponse } from '@angular/common/http';
import { ISanction, Sanction } from 'src/app/shared/model/sanction';
import { AppCommonModule } from "src/app/shared/common/app-common.module";
import { CardModule } from "primeng/card";
import { CreerModifierSanctionComponent } from './creer-modifier-sanction/creer-modifier-sanction.component';
import { DetailsSanctionComponent } from './details-sanction/details-sanction.component';

@Component({
  selector: 'app-sanction',
  templateUrl: './sanction.component.html',
  styleUrls: ['./sanction.component.scss'],
  
})
export class SanctionComponent implements OnInit, OnDestroy {

  routeData: Subscription | undefined;
  sanctionListSubscription: Subscription | undefined;

  sanctions: ISanction[] = [];
  sanction: ISanction = new Sanction();

  timeoutHandle: any;
  totalRecords = 0;
  recordsPerPage = environment.recordsPerPage;

  enableBtnInfo = true;
  enableBtnEdit = true;
  enableBtnDelete = true;
  enableCreate = true;

  isLoading!: boolean;
  isOpInProgress!: boolean;
  isDialogOpInProgress!: boolean;

  showDialog = false;
  sanctionDetail = false;

  message: any;
  dialogErrorMessage: any;

  page = CURRENT_PAGE;
  previousPage?: number;
  maxSize = MAX_SIZE_PAGE;

  predicate!: string;
  ascending!: boolean;
  reverse: any;

  filtreLibelle?: string;

  constructor(
    private sanctionService: SanctionService,
    private activatedRoute: ActivatedRoute,
    private dialogService: DialogService,
    private dialogRef: DynamicDialogRef,
    private router: Router,
    private confirmationService: ConfirmationService
  ) {}

  /* ================= INIT / DESTROY ================= */

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(() => {
      this.loadAll();
    });
  }

  ngOnDestroy(): void {
    if (this.routeData) {
      this.routeData.unsubscribe();
      if (this.sanctionListSubscription) {
        this.sanctionListSubscription.unsubscribe();
      }
    }
  }

  /* ================= FILTRE ================= */

  filtrer(): void {
    this.loadAll();
  }

  resetFilter(): void {
    this.filtreLibelle = undefined;
    this.filtrer();
  }

  /* ================= PAGINATION ================= */

  loadPage(event: any): void {
    if (event) {
      this.page = event.first / event.rows + 1;
      this.recordsPerPage = event.rows;
    }
    this.transition();
  }

  transition(): void {
    this.router.navigate(['./'], {
      relativeTo: this.activatedRoute.parent,
      queryParams: {
        page: this.page,
        sort: this.predicate + ',' + (this.reverse ? 'asc' : 'desc'),
      },
    });
    this.loadAll();
  }

  /* ================= LOAD ================= */

  loadAll(): void {
    const req = this.buildReq();
    this.sanctionService.query(req).subscribe(result => {
      if (result && result.body) {
        this.totalRecords = Number(result.headers.get('X-Total-Count'));
        this.sanctions = result.body || [];
      }
    });
  }

  sortMethod(): string[] {
    this.predicate = 'id';
    this.reverse = true;
    return [this.predicate + ',' + (this.reverse ? 'asc' : 'desc')];
  }

  buildReq(): any {
    let req: any = {
      page: this.page - 1,
      size: this.recordsPerPage,
      sort: this.sortMethod(),
    };

    if (this.filtreLibelle) {
      req = {
        ...req,
        'libelle.contains': this.filtreLibelle
      };
    }

    return req;
  }

  /* ================= MODALS ================= */

  openModalCreate(): void {
    this.dialogService.open(CreerModifierSanctionComponent, {
      header: 'Ajouter une sanction',
      width: '60%',
      contentStyle: { overflow: 'auto' },
      baseZIndex: 10000,
      maximizable: true,
      closable: true,
    }).onClose.subscribe(result => {
      if (result) {
        this.sanctions.push(result.body);
        this.isDialogOpInProgress = false;
        this.showMessage({ severity: 'success', summary: 'Sanction créée avec succès' });
      }
    });
  }

  openModalEdit(sanction: ISanction): void {
    this.dialogService.open(CreerModifierSanctionComponent, {
      header: 'Modifier une sanction',
      width: '60%',
      contentStyle: { overflow: 'auto' },
      baseZIndex: 10000,
      maximizable: true,
      closable: true,
      data: sanction
    }).onClose.subscribe(result => {
      if (result) {
        this.isDialogOpInProgress = false;
        this.loadAll();
        this.showMessage({ severity: 'success', summary: 'Sanction modifiée avec succès' });
      }
    });
  }

  openModalDetail(sanction: ISanction): void {
    this.dialogService.open(DetailsSanctionComponent, {
      header: 'Détails sanction',
      width: '60%',
      contentStyle: { overflow: 'auto' },
      baseZIndex: 10000,
      maximizable: true,
      data: sanction
    });
  }

  /* ================= DELETE ================= */

  onDelete(sanction: ISanction): void {
    this.confirmationService.confirm({
      message: 'Êtes-vous sûr de vouloir supprimer cette sanction ?',
      accept: () => {
        this.delete(sanction);
      }
    });
  }

  delete(selection: ISanction): void {
    this.isOpInProgress = true;
    this.sanctionService.delete(selection.id!).subscribe(() => {
      this.sanctions = this.sanctions.filter(s => s.id !== selection.id);
      this.isOpInProgress = false;
      this.totalRecords--;
      this.showMessage({
        severity: 'success',
        summary: 'Sanction supprimée avec succès',
      });
    }, error => {
      console.error('Sanction', JSON.stringify(error));
      this.isOpInProgress = false;
      this.showMessage({ severity: 'error', summary: error.error?.message });
    });
  }

  /* ================= ERRORS / MESSAGES ================= */

  handleError(error: HttpErrorResponse): void {
    console.error(`Processing Error: ${JSON.stringify(error)}`);
    this.isDialogOpInProgress = false;
    this.dialogErrorMessage = error.error?.title;
  }

  clearDialogMessages(): void {
    this.dialogErrorMessage = null;
  }

  showMessage(message: Message): void {
    this.message = message;
    this.timeoutHandle = setTimeout(() => {
      this.message = null;
    }, 5000);
  }
}
