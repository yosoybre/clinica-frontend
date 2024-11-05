import {
  Component,
  EventEmitter,
  inject,
  Input,
  OnChanges,
  Output,
  SimpleChanges,
} from '@angular/core';
import { lastValueFrom, Subscription } from 'rxjs';
import { FormHandler } from '../../../core/classes/form-handler.class';
import { FormResponse } from '../../../shared/models/form-response.model';
import { DoctorHttpService } from '../../services/doctor-http.service';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatOptionModule } from '@angular/material/core';
import { MatSelectModule } from '@angular/material/select';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { CatalogHttpService } from '../../../shared/services/catalog-http.service';
import { Doctor } from '../../../shared/models/doctor.model';
import { Role } from '../../../core/enums/role.enum';
import { PeopleFormHandler } from '../../../core/classes/people-form-handler.class';

@Component({
  selector: 'app-doctor-form',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatOptionModule,
    MatSelectModule,
    MatChipsModule,
    MatIconModule,
  ],
  templateUrl: './doctor-form.component.html',
  styleUrl: './doctor-form.component.css',
})
export class DoctorFormComponent
  extends PeopleFormHandler<Doctor>
  implements OnChanges
{
  @Input() personId!: string;
  @Output() formResponse = new EventEmitter<FormResponse>();
  @Output() cancelClicked = new EventEmitter<boolean>();
  public medicalSpecialities: string[] = [];

  private catalogService = inject(CatalogHttpService)

  constructor(
    private fb: FormBuilder,
    router: Router,
    route: ActivatedRoute,
    private doctorService: DoctorHttpService
  ) {
    super(doctorService, route, router);
  }

  ngOnInit(): void {
    this.getMedicalSpecialities();
    this.setForm();
    this.subscribeToEvents();
  }

  ngOnChanges({ personId }: SimpleChanges): void {
    if (personId && this.personId) {
      this.resourceId = this.personId;
      this.init(Role.Doctor);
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
      specialities: [[]],
      professional_license: [''],
      person_id: [this.resourceId || '', Validators.required],
    });
  }

  private async getMedicalSpecialities(): Promise<void> {
    try {
      const { data } = await lastValueFrom(
        this.catalogService.getMedicalSpecialities()
      );
      this.medicalSpecialities = data;
    } catch (e) {}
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
    specialities,
    professional_license,
  }: Doctor): void {
    this.form.get('person_id')?.setValue(this.resourceId);
    this.form.get('specialities')?.setValue(specialities);
    this.form.get('professional_license')?.setValue(professional_license);
  }

  onCancelClick() {
    if(this.isEdition || this.router.url.includes('detail')) {
      return this.cancelClicked.emit(true);
    }

    this.onOmitClicked()
  }
}
