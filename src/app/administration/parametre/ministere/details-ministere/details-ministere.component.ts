import { Component, Input, OnInit } from '@angular/core';
import { cloneDeep } from 'lodash';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { IMinistere, Ministere } from 'src/app/shared/model/ministere';
import { IStructure } from 'src/app/shared/model/structure';
import { TreeNode } from 'primeng/api';

@Component({
  selector: 'app-details-ministere',
  templateUrl: './details-ministere.component.html',
  styleUrls: ['./details-ministere.component.scss']
})
export class DetailsMinistereComponent implements OnInit {

  ministere: IMinistere = new Ministere();
  structures: IStructure[] = [];
  treeData: TreeNode[] = [];
  
  // Pour la table des structures
  rowsPerPage = 5;
  currentPage = 0;
  totalStructures = 0;

  constructor(
    private dialogRef: DynamicDialogRef,
    private dynamicDialog: DynamicDialogConfig
  ) {}

  ngOnInit(): void {
    if (this.dynamicDialog.data) {
      this.ministere = cloneDeep(this.dynamicDialog.data.ministere);
      this.structures = cloneDeep(this.dynamicDialog.data.structures || []);
      this.treeData = cloneDeep(this.dynamicDialog.data.treeData || []);
      this.totalStructures = this.structures.length;
    }
  }

  // Navigation dans la table
  onPageChange(event: any): void {
    this.currentPage = event.page;
    this.rowsPerPage = event.rows;
  }

  // Méthode pour obtenir le responsable complet
  getResponsableComplet(structure: IStructure): string {
    if (structure.nomResponsable || structure.prenomResponsable) {
      return `${structure.prenomResponsable || ''} ${structure.nomResponsable || ''}`.trim();
    }
    return 'Non assigné';
  }

  // Afficher la hiérarchie parente
  getParentHierarchy(structure: IStructure): string {
    if (!structure.parent) return '';
    
    let hierarchy = '';
    let currentParent = structure.parent;
    
    // Trouver tous les parents dans la liste des structures
    while (currentParent) {
      hierarchy = `${currentParent.libelle} → ${hierarchy}`;
      
      // Trouver le parent suivant
      const nextParent = this.structures.find(s => s.id === currentParent?.id)?.parent;
     // currentParent = nextParent;
    }
    
    return hierarchy;
  }

  // Obtenir le niveau de la structure
  getStructureLevel(structure: IStructure): string {
    return structure.niveauStructure?.libelle || 'Non défini';
  }

  // Obtenir la classe CSS pour le badge de niveau
  getLevelBadgeClass(structure: IStructure): string {
    const niveauId = structure.niveauStructure?.id;
    
    switch(niveauId) {
      case 1: return 'badge-primary';
      case 2: return 'badge-success';
      case 3: return 'badge-warning';
      case 4: return 'badge-info';
      default: return 'badge-secondary';
    }
  }

  clear(): void {
    this.dialogRef.close();
    this.dialogRef.destroy();
  }
}