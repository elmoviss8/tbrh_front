import { Component, Input } from '@angular/core';
import { cloneDeep } from 'lodash';
import { DynamicDialogRef, DynamicDialogConfig } from 'primeng/dynamicdialog';
import { IUserAccount, UserAccount } from 'src/app/shared/model/user-account';

@Component({
  selector: 'app-detail-user-account',
  templateUrl: './detail-user-account.component.html',
  styleUrls: ['./detail-user-account.component.scss']
})
export class DetailUserAccountComponent {
  userAccount: IUserAccount = new UserAccount();
  @Input() data: IUserAccount = new UserAccount();

  constructor(
    private dialogRef: DynamicDialogRef,
    private dynamicDialog:  DynamicDialogConfig,
) {}

  ngOnInit(): void {
    if (this.dynamicDialog.data) {
      this.userAccount = cloneDeep(this.dynamicDialog.data);
    }
    }

    clear(): void {
      this.dialogRef.close();
      this.dialogRef.destroy();
  }

}
