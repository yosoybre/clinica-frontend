import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { FormModalComponent } from '../form-modal/form-modal.component';
import { Role } from '../../../core/enums/role.enum';
import { PeopleListComponent } from '../../../dashboard-people/components/people-list/people-list.component';
import { RoomsListComponent } from '../../../dashboard-rooms/components/rooms-list/rooms-list.component';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';
import { AdmissionsListComponent } from '../../../dashboard-admissions/components/admissions-list/admissions-list.component';
import { ProductsListComponent } from '../../../dashboard-products/components/products-list/products-list.component';
import { LabAnalysisListComponent } from '../../../dashboard-lab-analysis/components/lab-analysis-list/lab-analysis-list.component';

@Component({
  selector: 'app-selectable-list-modal',
  standalone: true,
  imports: [
    CommonModule,
    PeopleListComponent,
    RoomsListComponent,
    MatButtonModule,
    AdmissionsListComponent,
    ProductsListComponent,
    LabAnalysisListComponent,
  ],
  templateUrl: './selectable-list-modal.component.html',
  styleUrl: './selectable-list-modal.component.css',
})
export class SelectableListModalComponent implements OnInit {
  data = inject(MAT_DIALOG_DATA);
  router = inject(Router);
  dialogRef = inject(MatDialogRef<FormModalComponent>);
  listType!: 'person' | 'room' | 'admission' | 'product' | 'analysis';
  role!: Role;
  selectedItem: any;
  filter!: {[key: string]: any}

  ngOnInit(): void {
    const { listType, role, filter } = this.data;
    this.listType = listType;
    this.role = role;
    this.filter = filter;
  }

  get selectWhat(): string {
    if(this.listType === 'room') {
      return 'Habitación'
    }

    if(this.listType === 'admission') {
      return 'Admisión'
    }

    if(this.listType === 'product') {
      return 'Producto'
    }

    if(this.listType === 'analysis') {
      return 'Análisis'
    }

    return this.role === Role.Patient ? 'Paciente' : 'Médico'
  }

  onCancelClick() {
    this.clearQueryParams();
    this.dialogRef.close();
  }

  onSelectClick() {
    this.clearQueryParams();
    this.dialogRef.close({
      listType: this.listType,
      role: this.role,
      item: this.selectedItem,
    });
  }

  selectItem(item: any) {
    this.selectedItem = item;
  }

  private clearQueryParams() {
    this.router.navigate([], {
      queryParams: {},
    });
  }
}
