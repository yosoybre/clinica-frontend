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
import { PeopleFormHandler } from '../../../core/classes/people-form-handler.class';
import { FormResponse } from '../../../shared/models/form-response.model';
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
import { Role } from '../../../core/enums/role.enum';
import { Nurse } from '../../../shared/models/nurse.model.';
import { NurseHttpService } from '../../services/nurse-http.service';

@Component({
  selector: 'app-nurse-form',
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
  templateUrl: './nurse-form.component.html',
  styleUrl: './nurse-form.component.css',
})
export class NurseFormComponent
  extends PeopleFormHandler<Nurse>
  implements OnChanges, OnDestroy
{
  @Input() personId!: string;
  @Output() formResponse = new EventEmitter<FormResponse>();
  @Output() cancelClicked = new EventEmitter<boolean>();

  constructor(
    private fb: FormBuilder,
    router: Router,
    route: ActivatedRoute,
    private nurseService: NurseHttpService,
  ) {
    super(nurseService, route, router);
  }

  ngOnInit(): void {
    this.setForm();
    this.subscribeToEvents();
  }

  ngOnChanges({ personId }: SimpleChanges): void {
    if (personId && this.personId) {
      this.resourceId = this.personId;
      this.init(Role.Nurse);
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
      professional_license: [''],
      person_id: [this.resourceId || ''],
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

  private fillFormForEdition({professional_license}: Nurse): void {
    this.form.get('person_id')?.setValue(this.resourceId);
    this.form.get('professional_license')?.setValue(professional_license);
  
  }

  onCancelClick() {
    if (this.isEdition || this.router.url.includes('detail')) {
      return this.cancelClicked.emit(true);
    }

    this.onOmitClicked();
  }
}
