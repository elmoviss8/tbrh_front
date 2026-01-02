import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { DialogModule } from 'primeng/dialog';
import { DividerModule } from 'primeng/divider';
import { DropdownModule } from 'primeng/dropdown';
import { DynamicDialogModule } from 'primeng/dynamicdialog';
import { InputTextModule } from 'primeng/inputtext';
import { CalendarModule } from 'primeng/calendar';
import { MessageModule } from 'primeng/message';
import { PaginatorModule } from 'primeng/paginator';
import { ProgressBarModule } from 'primeng/progressbar';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { TableModule } from 'primeng/table';
import { AppCommonModule } from 'src/app/shared/common/app-common.module';
import { FonctionRoutingModule } from '../fonction/fonction-routing.module';
import { FormationComponent } from './formation.component';
import { CreerModifierFormationComponent } from './creer-modifier-formation/creer-modifier-formation.component';
import { DetailsFormationComponent } from './details-formation/details-formation.component';
import { FormationRoutingModule } from './formation-routing.module';


@NgModule({
  declarations: [
        FormationComponent,
        CreerModifierFormationComponent,
        DetailsFormationComponent
  ],
  imports: [
    CommonModule,
    FormationRoutingModule,
                ReactiveFormsModule,
                FormsModule,
                ButtonModule,
                DynamicDialogModule,
                TableModule,
                CardModule,
                InputTextModule,
                CalendarModule,
                DialogModule,
                DividerModule,
                ProgressBarModule,
                MessageModule,
                DropdownModule,
                AppCommonModule,
                ConfirmDialogModule,
                ProgressSpinnerModule,
                PaginatorModule,
            FonctionRoutingModule
  ]
})
export class FormationModule { }
