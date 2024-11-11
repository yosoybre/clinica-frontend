import { Component, inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { FormModalComponent } from '../../../shared/components/form-modal/form-modal.component';
import { FormResponse } from '../../../shared/models/form-response.model';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Admission } from '../../../shared/models/admission.model';
import { AdmissionHttpService } from '../../services/admission-http.service';
import { lastValueFrom } from 'rxjs';
import { SnackbarService } from '../../../shared/services/snackbar.service';
import {
  MatNativeDateTimeModule,
  MatTimepickerModule,
} from '@dhutaryan/ngx-mat-timepicker';
import { MomentDateAdapter } from '@angular/material-moment-adapter';
import {
  DateAdapter,
  MAT_DATE_LOCALE,
  MAT_DATE_FORMATS,
} from '@angular/material/core';
import { DATE_FORMAT } from '../../../core/constants/date-format';

@Component({
  selector: 'app-admission-discharge-modal',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatDatepickerModule,
    MatProgressSpinnerModule,
    MatNativeDateTimeModule,
    MatTimepickerModule,
  ],
  templateUrl: './admission-discharge-modal.component.html',
  styleUrl: './admission-discharge-modal.component.css',
  providers: [
    {
      provide: DateAdapter,
      useClass: MomentDateAdapter,
      deps: [MAT_DATE_LOCALE],
    },
    { provide: MAT_DATE_FORMATS, useValue: DATE_FORMAT },
  ],
})
export class AdmissionDischargeModalComponent implements OnInit {
  data = inject(MAT_DIALOG_DATA);
  admissionService = inject(AdmissionHttpService);
  dialogRef = inject(MatDialogRef<FormModalComponent>);
  private fb = inject(FormBuilder);

  formResponse!: FormResponse;
  admission!: Admission;
  maxDate = new Date();
  public form!: FormGroup;
  protected snackbarService = inject(SnackbarService);

  ngOnInit(): void {
    const { admission } = this.data;
    this.admission = admission;
    this.setForm();
  }

  closeModal() {
    this.dialogRef.close(this.formResponse);
  }

  handleFormResponse(response: FormResponse) {
    this.formResponse = response;
    if (response.status) {
      this.closeModal();
    }
  }

  get isLoading(): boolean {
    return this.admissionService.isLoading;
  }

  private setForm() {
    this.form = this.fb.group({
      finished_at: [this.maxDate, [Validators.required]],
      finished_time: [this.maxDate, [Validators.required]],
    });
  }

  async onSubmit() {
    if (this.form.valid) {
      this.admissionService.isLoading = true;
      try {
        const res = await lastValueFrom(
          this.admissionService.discharge(this.admission._id, this.form.value),
        );
        //this.formResponse = res;
        // @ts-ignore
        this.formResponse = {
          status: true,
          message: res.message,
          data: res.data,
        };
        this.snackbarService.openSnackBar(
          res.message as string,
          'OK',
          'success',
        );
        this.closeModal();
        // @ts-ignore
      } catch (e) {
        // @ts-ignore
        const message =  e?.error?.message || 'No fue posible realizar el registro';
        this.snackbarService.openSnackBar(message, 'OK', 'error');
      }
      this.admissionService.isLoading = false;
    }
  }
}
