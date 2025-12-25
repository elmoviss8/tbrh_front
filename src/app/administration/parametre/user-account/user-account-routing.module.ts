import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ProfilAgentComponent } from './user-account.component';
import { User } from 'src/app/shared/model/user';
import { UserAccountComponent } from './user-account.component copy';

const routes: Routes = [
  {
    path: '', component: UserAccountComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class UserAccountRoutingModule { }
