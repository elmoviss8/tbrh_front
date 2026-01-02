import { Component, Input } from '@angular/core';
import { cloneDeep } from 'lodash';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { ISanction, Sanction } from 'src/app/shared/model/sanction';

@Component({
  selector: 'app-details-sanction',
  templateUrl: './details-sanction.component.html',
  styleUrls: ['./details-sanction.component.scss']
})
export class DetailsSanctionComponent {
sanction: ISanction = new Sanction();
  @Input() data: ISanction = new Sanction();

  constructor(
    private dialogRef: DynamicDialogRef,
    private dynamicDialog:  DynamicDialogConfig,
) {}

  ngOnInit(): void {
    if (this.dynamicDialog.data) {
      this.sanction = cloneDeep(this.dynamicDialog.data);
    }
    }

    clear(): void {
      this.dialogRef.close();
      this.dialogRef.destroy();
  }
}
