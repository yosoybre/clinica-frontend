import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import {
  FormGroup,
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
import { Subscription } from 'rxjs';
import { FormHandler } from '../../../core/classes/form-handler.class';
import { Person } from '../../../shared/models/person.model';
import { ActivatedRoute, Router } from '@angular/router';
import {MatRadioModule} from '@angular/material/radio';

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
export class PersonFormComponent extends FormHandler<Person> {
  @Input()
  set personId(value: string) {
    this.resourceId = value;
  }
  @Input() roles: Role[] = [];
  @Output() formResponse = new EventEmitter<FormResponse>();
  private formResponseSubscription!: Subscription; // Almacena la suscripción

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

    // Suscribirse al BehaviorSubject
    this.formResponseSubscription = this.formResponse$.subscribe((response) => {
      if (response) {
        // Manejar la respuesta aquí
        this.formResponse.emit(response);
      }
    });
  }

  ngOnDestroy(): void {
    // Destruir la suscripción para evitar fugas de memoria
    if (this.formResponseSubscription) {
      this.formResponseSubscription.unsubscribe();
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
      gender: ['male', Validators.required]
    });
  }
}
