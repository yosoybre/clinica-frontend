import {
  AfterViewInit,
  Component,
  inject,
  Input,
  OnInit,
  TemplateRef,
  ViewChild,
} from '@angular/core';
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
import { UserFormComponent } from '../user-form/user-form.component';
import { PatientFormComponent } from '../patient-form/patient-form.component';
import { DoctorFormComponent } from '../doctor-form/doctor-form.component';
import { ReceptionistFormComponent } from '../receptionist-form/receptionist-form.component';
import { NurseFormComponent } from '../nurse-form/nurse-form.component';

export type NewRole = 'person';

// Combinar ambos tipos
export type CombinedRole = Role | NewRole;

interface RoleStep {
  role: Role;
  label: string; // Label personalizado para el rol
  template: TemplateRef<any>; // Plantilla para el rol
  formResponse: FormResponse | null; // Respuesta del formulario
}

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
    UserFormComponent,
    PatientFormComponent,
    DoctorFormComponent,
    ReceptionistFormComponent,
    NurseFormComponent,
  ],
  templateUrl: './people-create.component.html',
  styleUrl: './people-create.component.css',
})
export class PeopleCreateComponent implements OnInit, AfterViewInit {
  @ViewChild('userTemplate', { static: true }) userTemplate!: TemplateRef<any>;
  @ViewChild('patientTemplate', { static: true })
  patientTemplate!: TemplateRef<any>;
  @ViewChild('doctorTemplate', { static: true })
  doctorTemplate!: TemplateRef<any>;
  @ViewChild('receptionistTemplate', { static: true })
  receptionistTemplate!: TemplateRef<any>;
  @ViewChild('nurseTemplate', { static: true })
  nurseTemplate!: TemplateRef<any>;

  @Input() roles: Role[] = [];
  personForm!: FormResponse;

  roleSteps: RoleStep[] = [];

  ngOnInit(): void {}

  ngAfterViewInit(): void {
    this.initializeTabRoles();
  }

  handleFormResponse(resource: CombinedRole, response: FormResponse): void {
    switch (resource) {
      case 'person':
        this.personForm = response;
        break;
    }
  }

  private initializeTabRoles(): void {
    this.roleSteps = this.roles.map((role) => {
      let template!: TemplateRef<any>;
      let label!: string;

      switch (role) {
        case 'user':
          label = 'Datos de usuario';
          template = this.userTemplate; // Asegúrate de tener el template definido en el HTML
          break;
        case 'patient':
          label = 'Datos de paciente';
          template = this.patientTemplate; // Asegúrate de tener el template definido en el HTML
          break;
        case 'doctor':
          label = 'Datos del médico';
          template = this.doctorTemplate; // Asegúrate de tener el template definido en el HTML
          break;
        case 'receptionist':
          label = 'Datos del recepcionista';
          template = this.receptionistTemplate; // Asegúrate de tener el template definido en el HTML
          break;
        case 'nurse':
          label = 'Datos del enfermero/a';
          template = this.nurseTemplate; // Asegúrate de tener el template definido en el HTML
          break;
      }

      return {
        role,
        label,
        template,
        formResponse: null, // Inicializar con un objeto FormResponse vacío
      };
    });
  }
}
