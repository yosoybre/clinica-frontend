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
import { MatStepper, MatStepperModule } from '@angular/material/stepper';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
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
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';
import { AdmissionFormComponent } from '../../../dashboard-admissions/components/admission-form/admission-form.component';
import { CashierFormComponent } from '../cashier-form/cashier-form.component';
import { CeucondiFormComponent } from '../ceucondi-form/ceucondi-form.component';

interface RoleStep {
  role: `${Role}` | 'admission';
  label: string; // Label personalizado para el rol
  template: TemplateRef<any>; // Plantilla para el rol
  formResponse: FormResponse | null; // Respuesta del formulario
  icon: string;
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
    NurseFormComponent,
    ReceptionistFormComponent,
    CashierFormComponent,
    MatIconModule,
    AdmissionFormComponent,
    CeucondiFormComponent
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
  @ViewChild('cashierTemplate', { static: true })
  cashierTemplate!: TemplateRef<any>;
  @ViewChild('ceucondiTemplate', { static: true })
  ceucondiTemplate!: TemplateRef<any>;
  @ViewChild('nurseTemplate', { static: true })
  nurseTemplate!: TemplateRef<any>;
  @ViewChild('admissionTemplate', { static: true })
  admissionTemplate!: TemplateRef<any>;

  @ViewChild('stepper') private stepper!: MatStepper;

  @Input() roles: Role[] = [];

  personForm!: FormResponse;

  roleSteps: RoleStep[] = [];

  constructor(private readonly router: Router) {}

  ngOnInit(): void {}

  ngAfterViewInit(): void {
    this.initializeTabRoles();
  }

  handleFormResponse(
    resource: `${Role}` | 'person' | 'admission',
    response: FormResponse,
  ): void {
    if (resource === 'person') {
      this.personForm = response;

      if (response.status) {
        if (this.roleSteps.length) {
          setTimeout(() => {
            this.stepper.next();

            // Este codigo salta el formulatio de Recepcionista (revisar on init de receptionist-form)
            if (
              this.currentRole === Role.Receptionist ||
              this.currentRole === Role.Cashier ||
              this.currentRole === Role.CEUCONDI
            ) {
              setTimeout(() => this.stepper.next(), 5);
            }
          }, 5);
        } else {
          this.navigateToProfile();
        }
      }
    } else {
      const index = this.roleSteps.findIndex((step) => step.role === resource);

      try {
        this.roleSteps[index].formResponse = response;
        setTimeout(() => {
          this.stepper.next();
        }, 5);
        if (index === this.roleSteps.length - 1) {
          this.navigateToProfile();
        }
      } catch (e) {
        this.navigateToProfile();
      }
    }
  }

  private navigateToProfile() {
    this.router.navigate([
      'dashboard',
      'people',
      this.personForm?.data?._id,
      'detail',
    ]);
  }

  private initializeTabRoles(): void {
    this.roleSteps = this.roles.map((role) => {
      let template!: TemplateRef<any>;
      let label!: string;
      let icon!: string;

      switch (role) {
        case 'user':
          label = 'Datos de usuario';
          template = this.userTemplate; // Asegúrate de tener el template definido en el HTML
          icon = 'manage_accounts';
          break;
        case 'patient':
          label = 'Datos de paciente';
          template = this.patientTemplate; // Asegúrate de tener el template definido en el HTML
          icon = 'personal_injury';
          break;
        case 'doctor':
          label = 'Datos del médico';
          template = this.doctorTemplate; // Asegúrate de tener el template definido en el HTML
          icon = 'medication';
          break;
        case 'receptionist':
          label = 'Datos del recepcionista';
          template = this.receptionistTemplate; // Asegúrate de tener el template definido en el HTML
          icon = 'person_apron';
          break;
        case 'cashier':
          label = 'Datos del cajero';
          template = this.cashierTemplate; // Asegúrate de tener el template definido en el HTML
          icon = 'face_4';
          break;
          case 'ceucondi':
          label = 'Datos del CEUCONDI';
          template = this.ceucondiTemplate; // Asegúrate de tener el template definido en el HTML
          icon = 'face_4';
          break;
        case 'nurse':
          label = 'Datos del enfermero/a';
          template = this.nurseTemplate; // Asegúrate de tener el template definido en el HTML
          icon = 'medication';
          break;
      }

      return {
        role,
        label,
        template,
        icon,
        formResponse: null, // Inicializar con un objeto FormResponse vacío
      };
    });

    if (this.roles.includes(Role.Patient)) {
      this.roleSteps.push({
        role: 'admission',
        label: 'Datos de la admisión',
        template: this.admissionTemplate,
        icon: '',
        formResponse: null,
      });
    }

    if (
      this.roles.includes(Role.Nurse) ||
      this.roles.includes(Role.Receptionist) ||
      this.roles.includes(Role.Cashier) || 
      this.roles.includes(Role.CEUCONDI)
    ) {
      this.roleSteps.push({
        role: 'user',
        label: 'Datos del usuario',
        template: this.userTemplate,
        icon: 'manage_accounts',
        formResponse: null,
      });
    }
  }

  get personRegistered(): Person {
    return this.personForm?.data as Person;
  }

  get currentStep(): number {
    return this.stepper?.selectedIndex ?? 0;
  }

  get currentRole(): string {
    return this.roleSteps[this.currentStep - 1]?.role ?? '';
  }
}
