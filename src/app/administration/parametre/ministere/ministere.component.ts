import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ConfirmationService, Message } from 'primeng/api';
import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { Subscription } from 'rxjs';
import { CURRENT_PAGE, MAX_SIZE_PAGE } from 'src/app/shared/constants/pagination.constants';
import { IMinistere, Ministere } from 'src/app/shared/model/ministere';
import { MinistereService } from 'src/app/shared/service/ministere.service';
import { environment } from 'src/environments/environment';
import { CreerModifierMinistereComponent } from './creer-modifier-ministere/creer-modifier-ministere.component';
import { DetailsMinistereComponent } from './details-ministere/details-ministere.component';
import { HttpErrorResponse } from '@angular/common/http';
import { TreeNode } from 'primeng/api';

@Component({
  selector: 'app-ministere',
  templateUrl: './ministere.component.html',
  styleUrls: ['./ministere.component.scss']
})
export class MinistereComponent {

  routeData: Subscription | undefined;
  categorieListSubscription: Subscription | undefined;
  ministeres: IMinistere[] = [];
  ministere: IMinistere = new Ministere();
  timeoutHandle: any;
  totalRecords: number = 0;
  recordsPerPage = environment.recordsPerPage;
  enableBtnInfo = true;
  enableBtnEdit = true;
  enableBtnDelete = true;
  enableCreate = true;
  isLoading!: boolean;
  isOpInProgress!: boolean;
  isDialogOpInProgress!: boolean;
  showDialog = false;
  regionDetail: boolean = false;
  message: any;
  dialogErrorMessage: any;
  page = CURRENT_PAGE;
  previousPage?: number;
  maxSize = MAX_SIZE_PAGE;
  predicate!: string;
  ascending!: boolean;
  reverse: any;
  filtreLibelle: string | undefined;

  // Cache pour les structures chargées
  private structuresCache = new Map<number, any>();

  constructor(
    private ministereService: MinistereService,
    private activatedRoute: ActivatedRoute,
    private dialogService: DialogService,
    private dialogRef: DynamicDialogRef,
    private router: Router,
    private confirmationService: ConfirmationService
  ) { }

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(
      () => {
        this.loadAll();
      }
    );
  }

  ngOnDestroy(): void {
    if (this.routeData) {
      this.routeData.unsubscribe();
      if (this.categorieListSubscription) {
        this.categorieListSubscription.unsubscribe();
      }
    }
  }

  // Charge toutes les structures pour un ministère
  loadStructuresForMinistere(ministere: IMinistere): Promise<any> {
    return new Promise((resolve, reject) => {
      // Vérifier si les structures sont déjà en cache
      if (ministere.id && this.structuresCache.has(ministere.id)) {
        ministere.structures = this.structuresCache.get(ministere.id);
        resolve(ministere);
        return;
      }

      // Charger les structures depuis l'API
      if (ministere.id) {
        this.ministereService.getStructuresByMinistere(ministere.id)
          .subscribe({
            next: (structures) => {
              ministere.structures = structures || [];
              
              // Mettre en cache
              this.structuresCache.set(ministere.id!, structures);
              
              // Générer les données d'arbre hiérarchique
              const treeData = this.generateTreeData(ministere.structures);
              ministere['treeData'] = treeData; // Ajouter les données d'arbre
              
              resolve(ministere);
            },
            error: (error) => {
              console.error('Erreur lors du chargement des structures', error);
              ministere.structures = [];
              ministere['treeData'] = [];
              resolve(ministere);
            }
          });
      } else {
        ministere.structures = [];
        ministere['treeData'] = [];
        resolve(ministere);
      }
    });
  }

  // Générer les données d'arbre hiérarchique
  private generateTreeData(structures: any[]): TreeNode[] {
    if (!structures || structures.length === 0) {
      return [];
    }

    // Créer un map pour un accès rapide
    const structureMap = new Map<number, any>();
    structures.forEach(structure => {
      structureMap.set(structure.id!, {
        ...structure,
        children: []
      });
    });

    // Construire l'arbre
    const treeData: TreeNode[] = [];

    structures.forEach(structure => {
      const node = structureMap.get(structure.id!);
      
      if (!structure.parent || !structure.parent.id) {
        // Racine
        treeData.push({
          label: this.getStructureLabel(structure),
          data: structure,
          expanded: true,
          children: node.children
        });
      } else {
        // Trouver le parent
        const parent = structureMap.get(structure.parent.id);
        if (parent) {
          parent.children.push({
            label: this.getStructureLabel(structure),
            data: structure,
            expanded: true,
            children: node.children
          });
        }
      }
    });

    return treeData;
  }

  private getStructureLabel(structure: any): string {
    return `${structure.libelle}${structure.sigle ? ` (${structure.sigle})` : ''}`;
  }

  // Méthode pour préparer les données pour le modal
  prepareMinistereForDetail(ministere: IMinistere): Promise<any> {
    return this.loadStructuresForMinistere(ministere);
  }

  /** Permet d'afficher un modal pour voir les détails */
  openModalDetail(ministere: IMinistere): void {
    // Afficher un indicateur de chargement
    this.isLoading = true;
    
    this.prepareMinistereForDetail(ministere)
      .then((ministereWithStructures) => {
        this.isLoading = false;
        
        this.dialogService.open(DetailsMinistereComponent,
          {
            header: 'Détails du ministère',
            width: '80%',
            contentStyle: { 
              overflow: 'auto',
              'max-height': '90vh'
            },
            baseZIndex: 10000,
            maximizable: true,
            closable: true,
            data: {
              ministere: ministereWithStructures,
              structures: ministereWithStructures.structures,
              treeData: ministereWithStructures['treeData']
            }
          });
      })
      .catch(error => {
        this.isLoading = false;
        console.error('Erreur lors de la préparation des données', error);
      });
  }

  // Vider le cache si nécessaire
  clearStructuresCache(): void {
    this.structuresCache.clear();
  }

  // Rafraîchir les structures pour un ministère spécifique
  refreshStructures(ministereId: number): void {
    this.structuresCache.delete(ministereId);
    
    // Si le ministère est dans la liste, recharger ses structures
    const ministere = this.ministeres.find(m => m.id === ministereId);
    if (ministere) {
      this.loadStructuresForMinistere(ministere);
    }
  }

  // Les autres méthodes restent inchangées...
  filtrer(): void {
    this.loadAll();
  }

  resetFilter(): void {
    this.filtreLibelle = undefined;
    this.filtrer();
  }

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

  loadAll(): void {
    const req = this.buildReq();
    this.ministereService.query(req).subscribe(result => {
      if (result && result.body) {
        this.totalRecords = Number(result.headers.get('X-Total-Count'));
        this.ministeres = result.body || [];
      }
    });
  }

  sortMethod(): string[] {
    this.predicate = 'id';
    this.reverse = true;
    const result = [this.predicate + ',' + (this.reverse ? 'asc' : 'desc')];
    return result;
  }

  buildReq(): any {
    let req = {
      page: this.page - 1,
      size: this.recordsPerPage,
      sort: this.sortMethod(),
    };
    let obj: any;
    if (this.filtreLibelle) {
      obj = {};
      obj['libelle.contains'] = this.filtreLibelle;
      req = Object.assign({}, req, obj);
    }
    return req;
  }

  /** Permet d'afficher un modal pour l'ajout */
  openModalCreate(): void {
    this.dialogService.open(CreerModifierMinistereComponent,
      {
        header: 'Ajouter un ministere',
        width: '60%',
        contentStyle: { overflow: 'auto', },
        baseZIndex: 10000,
        maximizable: true,
        closable: true,
      }
    ).onClose.subscribe(result => {
      if (result) {
        this.ministeres.push(result.body);
        this.totalRecords++;
        this.isDialogOpInProgress = false;
        this.showMessage({ severity: 'success', summary: 'ministere creer avec succès' });
      }
    });
  }

  /** Permet d'afficher un modal pour la modification */
  openModalEdit(ministere: IMinistere): void {
    this.dialogService.open(CreerModifierMinistereComponent,
      {
        header: 'Modifier un ministere',
        width: '60%',
        contentStyle: { overflow: 'auto' },
        baseZIndex: 10000,
        maximizable: true,
        closable: true,
        data: ministere
      }).onClose.subscribe(result => {
        if (result) {
          this.isDialogOpInProgress = false;
          // Vider le cache pour ce ministère
          if (ministere.id) {
            this.structuresCache.delete(ministere.id);
          }
          this.loadAll();
          this.showMessage({ severity: 'success', summary: 'ministere modifié avec succès' });
        }
      });
  }

  // Suppression
  onDelete(ministere: IMinistere) {
    this.confirmationService.confirm({
      message: 'Etes-vous sur de vouloir supprimer ce ministere?',
      accept: () => {
        this.delete(ministere);
      }
    });
  }

  delete(selection: any) {
    this.isOpInProgress = true;
    this.ministereService.delete(selection.id).subscribe(() => {
      this.ministeres = this.ministeres.filter(ministere => ministere.id !== selection.id);
      selection = null;
      this.isOpInProgress = false;
      this.totalRecords--;
      
      // Supprimer du cache
      this.structuresCache.delete(selection.id);
      
      this.showMessage({
        severity: 'success',
        summary: 'ministere supprimé avec succès',
      });
    }, (error) => {
      console.error("commune " + JSON.stringify(error));
      this.isOpInProgress = false;
      this.showMessage({ severity: 'error', summary: error.error.message });
    });
  }

  // Errors
  handleError(error: HttpErrorResponse) {
    console.error(`Processing Error: ${JSON.stringify(error)}`);
    this.isDialogOpInProgress = false;
    this.dialogErrorMessage = error.error.title;
  }

  // Messages
  clearDialogMessages() {
    this.dialogErrorMessage = null;
  }

  showMessage(message: Message) {
    this.message = message;
    this.timeoutHandle = setTimeout(() => {
      this.message = null;
    }, 5000);
  }
}