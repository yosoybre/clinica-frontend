import { Component, inject, Input, ViewChild } from '@angular/core';
import { Role } from '../../../core/enums/role.enum';
import { CommonModule } from '@angular/common';
import { MatStepperModule } from '@angular/material/stepper';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { PersonFormComponent } from '../person-form/person-form.component';
import { FormResponse } from '../../../shared/models/form-response.model';
import { Person } from '../../../shared/models/person.model';

export type NewRole = 'person';

// Combinar ambos tipos
export type CombinedRole = Role | NewRole;

@Component({
  selector: 'app-people-create',
  standalone: true,
  imports: [
    CommonModule,
    MatStepperModule,
    ReactiveFormsModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    PersonFormComponent,
  ],
  templateUrl: './people-create.component.html',
  styleUrl: './people-create.component.css',
})
export class PeopleCreateComponent {
  @Input() roles: Role[] = [];
  personForm!: FormResponse;

  handleFormResponse(resource: CombinedRole, response: FormResponse): void {
    switch (resource) {
      case 'person':
        this.personForm = response;
        break;
    }
  }
}
