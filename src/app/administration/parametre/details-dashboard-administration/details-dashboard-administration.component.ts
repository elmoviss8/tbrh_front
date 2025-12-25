import { Component, Input } from '@angular/core';
import { cloneDeep } from 'lodash';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { Dashboard, IDashboard } from 'src/app/shared/model/dashboard';

@Component({
  selector: 'app-details-dashboard-administration',
  templateUrl: './details-dashboard-administration.component.html',
  styleUrls: ['./details-dashboard-administration.component.scss']
})
export class DetailsDashboardAdministrationComponent {
dashboard: IDashboard = new Dashboard();
  @Input() data: IDashboard = new Dashboard();

  constructor(
    private dialogRef: DynamicDialogRef,
    private dynamicDialog:  DynamicDialogConfig,
) {}

  ngOnInit(): void {
    if (this.dynamicDialog.data) {
      this.dashboard = cloneDeep(this.dynamicDialog.data);
    }
    }

    clear(): void {
      this.dialogRef.close();
      this.dialogRef.destroy();
  }
}
