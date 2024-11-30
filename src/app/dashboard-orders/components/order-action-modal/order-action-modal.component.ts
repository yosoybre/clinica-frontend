import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, Inject } from '@angular/core';
import {
  FormGroup,
  FormBuilder,
  Validators,
  ReactiveFormsModule,
  FormsModule,
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import {
  MatDialogRef,
  MAT_DIALOG_DATA,
  MatDialogModule,
} from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { ApiService } from '../../../core/services/api/api.service';
import { lastValueFrom } from 'rxjs';

interface ModalData {
  action: 'Send' | 'Cancel' | 'Complete';
  title: string;
  description: string;
  endpoint: string;
}

@Component({
  selector: 'app-order-action-modal',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
    ReactiveFormsModule,
    FormsModule,
    MatFormFieldModule,
    MatButtonModule,
    MatInputModule,
  ],
  templateUrl: './order-action-modal.component.html',
  styleUrl: './order-action-modal.component.css',
})
export class OrderActionModalComponent {
  cancelForm: FormGroup;

  constructor(
    public dialogRef: MatDialogRef<OrderActionModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: ModalData,
    private fb: FormBuilder,
    private readonly apiService: ApiService,
  ) {
    this.cancelForm = this.fb.group({
      reason: ['', Validators.required],
    });
  }

  closeDialog(result: any = null): void {
    this.dialogRef.close(result);
  }

  async performAction(): Promise<void> {
    try {
      let payload = {};

      if (this.data.action === 'Cancel') {
        payload = { reason: this.cancelForm.value.reason };
      }

      const response = await lastValueFrom(
        this.apiService.put(this.data.endpoint, payload),
      );

      // Notify the parent component
      this.dialogRef.close({
        success: true,
        action: this.data.action,
        response,
      });
    } catch (e: any) {
      this.dialogRef.close({
        success: false,
        action: this.data.action,
        error: e,
        message: e?.error?.message,
        response: { message: e?.error?.message },
      });
    }
  }
}
