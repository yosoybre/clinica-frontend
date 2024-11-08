import {
  Component,
  EventEmitter,
  inject,
  Input,
  OnChanges,
  OnDestroy,
  Output,
  SimpleChanges,
} from '@angular/core';
import { Admission } from '../../../shared/models/admission.model';
import { CommonModule } from '@angular/common';
import {
  FormsModule,
  ReactiveFormsModule,
  FormBuilder,
  Validators,
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatRadioModule } from '@angular/material/radio';
import { Router, ActivatedRoute } from '@angular/router';
import { FormHandler } from '../../../core/classes/form-handler.class';
import { AdmissionHttpService } from '../../../dashboard-admissions/services/admission-http.service';
import { FormResponse } from '../../../shared/models/form-response.model';
import { MatDividerModule } from '@angular/material/divider';
import { MomentDateAdapter } from '@angular/material-moment-adapter';
import {
  DateAdapter,
  MAT_DATE_LOCALE,
  MAT_DATE_FORMATS,
} from '@angular/material/core';
import { DATE_FORMAT } from '../../../core/constants/date-format';
import {
  MatNativeDateTimeModule,
  MatTimepickerModule,
} from '@dhutaryan/ngx-mat-timepicker';
import { SelectableListModalComponent } from '../../../shared/components/selectable-list-modal/selectable-list-modal.component';
import { MatDialog } from '@angular/material/dialog';
import { Role } from '../../../core/enums/role.enum';
import { lastValueFrom, take } from 'rxjs';
import { Person } from '../../../shared/models/person.model';
import { Room } from '../../../shared/models/room.model';

@Component({
  selector: 'app-admission-form',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatDatepickerModule,
    MatRadioModule,
    MatProgressSpinnerModule,
    MatDividerModule,
    MatTimepickerModule,
    MatNativeDateTimeModule,
    SelectableListModalComponent,
  ],
  providers: [
    {
      provide: DateAdapter,
      useClass: MomentDateAdapter,
      deps: [MAT_DATE_LOCALE],
    },
    { provide: MAT_DATE_FORMATS, useValue: DATE_FORMAT },
  ],
  templateUrl: './admission-form.component.html',
  styleUrl: './admission-form.component.css',
})
export class AdmissionFormComponent
  extends FormHandler<Admission>
  implements OnChanges, OnDestroy
{
  @Input() id!: string;
  @Input() patient!: Person;
  @Output() formResponse = new EventEmitter<FormResponse>();
  @Output() cancelClicked = new EventEmitter<boolean>();

  private readonly dialog = inject(MatDialog);

  public selectedPatient: Person | null = null;
  public selectedDoctor: Person | null = null;
  public selectedRoom: Room | null = null;

  maxDate = new Date();

  constructor(
    private fb: FormBuilder,
    router: Router,
    route: ActivatedRoute,
    private readonly admissionService: AdmissionHttpService
  ) {
    super(admissionService, route, router);
  }

  ngOnInit(): void {
    this.setForm();
    this.subscribeToEvents();
    this.setPersonIfExists();
  }

  ngOnChanges({ id }: SimpleChanges): void {
    if (id && this.id) {
      this.resourceId = this.id;
      this.init();
    }
  }

  ngOnDestroy(): void {
    if (this.formResponseSubscription) {
      this.formResponseSubscription.unsubscribe();
    }
    if (this.dataSubscription) {
      this.dataSubscription.unsubscribe();
    }
  }

  private setForm() {
    this.form = this.fb.group({
      patient_id: ['', [Validators.required]],
      doctor_id: ['', [Validators.required]],
      room_id: ['', [Validators.required]],
      admissioned_at: [this.maxDate, [Validators.required]],
      admissioned_time: [this.maxDate, [Validators.required]],
      reason: ['', [Validators.required]],
      observations: [''],
    });
  }

  private subscribeToEvents() {
    this.formResponseSubscription = this.formResponse$.subscribe((response) => {
      if (response) {
        this.formResponse.emit(response);
      }
    });
    this.dataSubscription = this.dataFound$.subscribe((data) => {
      if (data) {
        this.fillFormForEdition(data);
      }
    });
  }

  private fillFormForEdition({
    doctor_id,
    room_id,
    admissioned_at,
    admissioned_time,
    reason,
    observations,
  }: Admission): void {
    this.form.get('doctor_id')?.setValue(doctor_id);
    this.form.get('room_id')?.setValue(room_id);
    this.form.get('admissioned_at')?.setValue(admissioned_at);
    this.form.get('admissioned_time')?.setValue(admissioned_time);
    this.form.get('reason')?.setValue(reason);
    this.form.get('observations')?.setValue(observations);
  }

  onCancelClick() {
    this.cancelClicked.emit(true);
  }

  get Role(): typeof Role {
    return Role;
  }

  openList(listType: 'person' | 'room', role?: Role) {
    const dialogRef = this.dialog.open(SelectableListModalComponent, {
      data: {
        listType,
        role,
        filter: this.getFilters(role),
      },
      minWidth: '90vw',
      maxWidth: '95vw',
      minHeight: '90vh'
    });

    dialogRef
      .afterClosed()
      .pipe(take(1))
      .subscribe((result) => {
        if (result) {
          this.handleResult(result);
        }
      });
  }

  private handleResult({ item, listType, role }: any) {
    if (listType === 'person') {
      if (role === 'patient') {
        this.selectedPatient = item;
        this.form.get('patient_id')?.setValue(this.selectedPatient?._id);
      } else if (role === 'doctor') {
        this.selectedDoctor = item;
        this.form.get('doctor_id')?.setValue(this.selectedDoctor?._id);
      }
    } else if (listType === 'room') {
      this.selectedRoom = item;
      this.form.get('room_id')?.setValue(this.selectedRoom?._id);
    }
  }

  private getFilters(personType?: Role): object {
    return {};
  }

  override async onSubmit() {
    if (this.form.valid) {
      try {
        const res = await lastValueFrom(
          this.isEdition
            ? this.admissionService.update(this.resourceId, this.form.value)
            : this.admissionService.register(this.form.value.patient_id, this.form.value)
        );
        // @ts-ignore
        this.snackbarService.openSnackBar(res.message as string,
          'OK',
          'success'
        );
        // @ts-ignore
        this.formResponse$.next({ ...res, status: true });
      } catch (e) {
        // @ts-ignore
        const message = e?.error?.message ||
          (this.isEdition
            ? 'No fue posible realizar la edición'
            : 'No fue posible realizar el registro');
        this.snackbarService.openSnackBar(message, 'OK', 'error');
        this.formResponse$.next({ status: false });
      }
    }
  }

  private setPersonIfExists() {
    if(this.patient) {
      this.selectedPatient = this.patient;
      this.form.get('patient_id')?.setValue(this.patient._id);
      debugger
    }
  }
}
