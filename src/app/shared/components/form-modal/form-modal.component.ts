import { Component, inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { FormResponse } from '../../models/form-response.model';
import { RoomFormComponent } from "../../../dashboard-rooms/components/room-form/room-form.component";

@Component({
  selector: 'app-form-modal',
  standalone: true,
  imports: [RoomFormComponent],
  templateUrl: './form-modal.component.html',
  styleUrl: './form-modal.component.css',
})
export class FormModalComponent implements OnInit {
  data = inject(MAT_DIALOG_DATA);
  dialogRef = inject(MatDialogRef<FormModalComponent>);
  formResponse!: FormResponse;
  resourceType!: string;
  resourceId!: string;

  ngOnInit(): void {
    const { id, type } = this.data;
    this.resourceId = id;
    this.resourceType = type;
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
