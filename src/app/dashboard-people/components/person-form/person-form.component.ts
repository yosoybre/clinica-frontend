import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, Input, OnChanges, OnDestroy, Output, SimpleChanges } from '@angular/core';
import {
  FormBuilder,
  Validators,
  FormsModule,
  ReactiveFormsModule,
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Role } from '../../../core/enums/role.enum';
import { FormResponse } from '../../../shared/models/form-response.model';
import { MatDatepickerModule } from '@angular/material/datepicker';
import {
  DateAdapter,
  MAT_DATE_FORMATS,
  MAT_DATE_LOCALE,
} from '@angular/material/core';
import { MomentDateAdapter } from '@angular/material-moment-adapter';
import { DATE_FORMAT } from '../../../core/constants/date-format';
import { PersonHttpService } from '../../services/person-http.service';
import { Person } from '../../../shared/models/person.model';
import { ActivatedRoute, Router } from '@angular/router';
import { MatRadioModule } from '@angular/material/radio';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { PatientFormComponent } from '../patient-form/patient-form.component';
import { PeopleFormHandler } from '../../../core/classes/people-form-handler.class';

@Component({
  selector: 'app-person-form',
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
    PatientFormComponent,
  ],
  providers: [
    {
      provide: DateAdapter,
      useClass: MomentDateAdapter,
      deps: [MAT_DATE_LOCALE],
    },
    { provide: MAT_DATE_FORMATS, useValue: DATE_FORMAT },
  ],
  templateUrl: './person-form.component.html',
  styleUrl: './person-form.component.css',
})
export class PersonFormComponent extends PeopleFormHandler<Person> 
implements OnChanges, OnDestroy
{
  @Input() roles: Role[] = [];
  @Input() personId!: string;
  @Output() formResponse = new EventEmitter<FormResponse>();
  @Output() cancelClicked = new EventEmitter<boolean>();

  maxDate = new Date();

  constructor(
    private fb: FormBuilder,
    router: Router,
    route: ActivatedRoute,
    personService: PersonHttpService
  ) {
    super(personService, route, router);
  }

  ngOnInit(): void {
    this.setForm();

    if (!this.resourceId) {
      this.form.get('roles')?.setValue(this.roles);
    }

    this.subscribeToEvents();
  }

  ngOnChanges({ personId }: SimpleChanges): void {
    if (personId && this.personId) {
      this.resourceId = this.personId;
      this.init('person');
    }
  }

  ngOnDestroy(): void {
    if (this.formResponseSubscription) {
      this.formResponseSubscription.unsubscribe();
    }
    if (this.roleDataSubscription) {
      this.roleDataSubscription.unsubscribe();
    }
  }

  private setForm() {
    this.form = this.fb.group({
      name: [
        '',
        [
          Validators.required,
          Validators.minLength(2),
          Validators.maxLength(50),
          Validators.pattern(/^[A-Za-zÁÉÍÓÚáéíóúÜüÑñ\s]+$/),
        ],
      ],
      last_name: [
        '',
        [
          Validators.required,
          Validators.minLength(2),
          Validators.maxLength(50),
          Validators.pattern(/^[A-Za-zÁÉÍÓÚáéíóúÜüÑñ\s]+$/),
        ],
      ],
      second_last_name: [
        '',
        [
          Validators.minLength(2),
          Validators.maxLength(50),
          Validators.pattern(/^[A-Za-zÁÉÍÓÚáéíóúÜüÑñ\s]+$/),
        ],
      ],
      date_of_birth: [
        '',
        [Validators.required /*Validators.pattern(/^\d{4}-\d{2}-\d{2}$/)*/],
      ],
      roles: [[]],
      gender: ['male', Validators.required],
      address: [''],
      phone: ['']
    });
  }

  private subscribeToEvents() {
    this.formResponseSubscription = this.formResponse$.subscribe((response) => {
      if (response) {
        this.formResponse.emit(response);
      }
    });
    this.roleDataSubscription = this.roleDataFound$.subscribe((data) => {
      if (data) {
        this.fillFormForEdition(data);
      }
    });
  }

  

  private fillFormForEdition({
    name,
    last_name,
    second_last_name,
    date_of_birth,
    gender,
    roles,
    address,
    phone
  }: Person): void {
    this.form.get('name')?.setValue(name);
    this.form.get('last_name')?.setValue(last_name);
    this.form.get('second_last_name')?.setValue(second_last_name);
    this.form.get('date_of_birth')?.setValue(date_of_birth);
    this.form.get('gender')?.setValue(gender);
    this.form.get('roles')?.setValue(roles);
    this.form.get('address')?.setValue(address);
    this.form.get('phone')?.setValue(phone);
  }

  onCancelClick() {
    this.cancelClicked.emit(true)
  }
}
