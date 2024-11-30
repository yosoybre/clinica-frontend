import { Component, inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { FormResponse } from '../../models/form-response.model';
import { RoomFormComponent } from '../../../dashboard-rooms/components/room-form/room-form.component';
import { ProductFormComponent } from '../../../dashboard-products/components/product-form/product-form.component';
import { InventoryFormComponent } from '../../../dashboard-inventory/components/inventory-form/inventory-form.component';
import { InventoryDetailComponent } from '../../../dashboard-inventory/components/inventory-detail/inventory-detail.component';
import { LabAnalysisFormComponent } from '../../../dashboard-lab-analysis/components/lab-analysis-form/lab-analysis-form.component';

@Component({
  selector: 'app-form-modal',
  standalone: true,
  imports: [RoomFormComponent, ProductFormComponent, InventoryFormComponent, InventoryDetailComponent, LabAnalysisFormComponent],
  templateUrl: './form-modal.component.html',
  styleUrl: './form-modal.component.css',
})
export class FormModalComponent implements OnInit {
  data = inject(MAT_DIALOG_DATA);
  dialogRef = inject(MatDialogRef<FormModalComponent>);
  formResponse!: FormResponse;
  resourceType!: string;
  resourceId!: string;
  productId?: string;

  ngOnInit(): void {
    const { id, type, productId } = this.data;
    this.resourceId = id;
    this.resourceType = type;
    this.productId = productId;
  }

  onCancelClick() {
    this.dialogRef.close(this.formResponse);
  }

  handleFormResponse(response: FormResponse) {
    this.formResponse = response;
    if (response.status) {
      this.onCancelClick();
    }
  }
}
