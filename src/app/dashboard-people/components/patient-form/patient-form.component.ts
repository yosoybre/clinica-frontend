import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { Patient } from '../../../shared/models/patient-model';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormControl, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatOptionModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { Subscription } from 'rxjs';
import { FormHandler } from '../../../core/classes/form-handler.class';
import { LoginMethodsComponent } from '../../../shared/components/login-methods/login-methods.component';
import { FormResponse } from '../../../shared/models/form-response.model';
import { PatientHttpService } from '../../services/patient-http.service';
import { Router, ActivatedRoute } from '@angular/router';
import { BLOOD_TYPES } from '../../../shared/constants/blood-types.constant';
import { MatListModule } from '@angular/material/list';

@Component({
  selector: 'app-patient-form',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatDatepickerModule,
    MatOptionModule,
    MatSelectModule,
    MatChipsModule,
    LoginMethodsComponent,
    MatIconModule,
  ],
  templateUrl: './patient-form.component.html',
  styleUrl: './patient-form.component.css',
})
export class PatientFormComponent
  extends FormHandler<Patient>
  implements OnChanges
{
  @Input() personId: string = '';
  @Input()
  set patientId(value: string) {
    this.resourceId = value;
  }
  @Output() formResponse = new EventEmitter<FormResponse>();

  private formResponseSubscription!: Subscription;

  public allergyInput = new FormControl('');

  public bloodTypes = BLOOD_TYPES;

  constructor(
    private fb: FormBuilder,
    router: Router,
    route: ActivatedRoute,
    private patientService: PatientHttpService
  ) {
    super(patientService, route, router);
  }


  ngOnInit(): void {
    this.setForm();
    this.subscribeToEvents();
  }

  ngOnChanges({ personId }: SimpleChanges): void {
    if (personId) {
      this.form?.get('person_id')?.setValue(this.personId);
    }
  }

  ngOnDestroy(): void {
    if (this.formResponseSubscription) {
      this.formResponseSubscription.unsubscribe();
    }
  }

  private setForm() {
    this.form = this.fb.group({
      observations: [''],
      allergies: [[]],
      blood_type: [''],
      person_id: ['', Validators.required],
    });
  }

  addAllergy(): void {
    const allergy = this.allergyInput.value?.trim();
    if (allergy && !this.form.value.allergies.includes(allergy)) {
      let previousAlergies = this.form.get('allergies')?.value || [];

      previousAlergies = [...previousAlergies, allergy]

      this.form.get('allergies')?.setValue(previousAlergies);
      this.allergyInput.reset();
    }
  }

  // Método para eliminar una alergia
  removeAllergy(index: number): void {
    const allergies = this.form.value.allergies;
    allergies.splice(index, 1);
    this.form.get('allergies')?.setValue(allergies);
  }

  private subscribeToEvents() {
    this.formResponseSubscription = this.formResponse$.subscribe((response) => {
      if (response) {
        // Manejar la respuesta aquí
        this.formResponse.emit(response);
      }
    });
  }
}
