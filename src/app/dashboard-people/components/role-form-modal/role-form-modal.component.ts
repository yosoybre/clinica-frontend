import { Component, inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Role } from '../../../core/enums/role.enum';
import { Person } from '../../../shared/models/person.model';
import { CommonModule } from '@angular/common';
import { PersonFormComponent } from '../person-form/person-form.component';
import { FormResponse } from '../../../shared/models/form-response.model';
import { PatientFormComponent } from '../patient-form/patient-form.component';
import { PersonTypePipe } from '../../../shared/pipes/person-type.pipe';
import { DoctorFormComponent } from '../doctor-form/doctor-form.component';
import { ReceptionistFormComponent } from '../receptionist-form/receptionist-form.component';
import { NurseFormComponent } from '../nurse-form/nurse-form.component';
import { UserFormComponent } from '../user-form/user-form.component';

@Component({
  selector: 'app-role-form-modal',
  standalone: true,
  imports: [
    CommonModule,
    PersonFormComponent,
    PatientFormComponent,
    PersonTypePipe,
    DoctorFormComponent,
    ReceptionistFormComponent,
    NurseFormComponent,
    UserFormComponent
  ],
  templateUrl: './role-form-modal.component.html',
  styleUrl: './role-form-modal.component.css',
})
export class RoleFormModalComponent implements OnInit {
  data = inject(MAT_DIALOG_DATA);
  dialogRef = inject(MatDialogRef<RoleFormModalComponent>);
  roleForm: Role | 'person' = 'person';
  person!: Person;
  formResponse!: FormResponse;

  ngOnInit(): void {
    const { role, person } = this.data;
    this.roleForm = role;
    this.person = person;
  }

  onCancelClick() {
    this.dialogRef.close({ status: this.formResponse?.status });
  }

  handleFormResponse(response: FormResponse) {
    this.formResponse = response;
    if (response.status) {
      this.onCancelClick();
    }
  }

  get role(): Role {
    return this.roleForm as Role;
  }
}
