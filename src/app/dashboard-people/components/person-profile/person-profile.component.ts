import { CommonModule, Location } from '@angular/common';
import {
  Component,
  Input,
  OnDestroy,
  OnInit,
  TemplateRef,
  ViewChild,
  inject,
} from '@angular/core';
import { PersonHttpService } from '../../services/person-http.service';
import { lastValueFrom, Subject, takeUntil } from 'rxjs';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { Person } from '../../../shared/models/person.model';
import { MatTabsModule } from '@angular/material/tabs';
import { AvatarComponent } from '../../../shared/components/avatar/avatar.component';
import { RolesComponent } from '../../../shared/components/roles/roles.component';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Role } from '../../../core/enums/role.enum';
import { PersonProfileTabComponent } from '../person-profile-tab/person-profile-tab.component';
import { UserProfileTabComponent } from '../user-profile-tab/user-profile-tab.component';
import { PatientProfileTabComponent } from '../patient-profile-tab/patient-profile-tab.component';
import { DoctorProfileTabComponent } from '../doctor-profile-tab/doctor-profile-tab.component';
import { ReceptionistProfileTabComponent } from '../receptionist-profile-tab/receptionist-profile-tab.component';
import { NurseProfileTabComponent } from '../nurse-profile-tab/nurse-profile-tab.component';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatButtonModule } from '@angular/material/button';
import { SnackbarService } from '../../../shared/services/snackbar.service';
import { AssignRoleModalComponent } from '../assign-role-modal/assign-role-modal.component';
import { MatDialog } from '@angular/material/dialog';
import { HasRoleDirective } from '../../../auth/directives/has-role.directive';
import { AuthService } from '../../../auth/services/auth.service';

interface RoleTab {
  role: Role;
  label: string; // Label personalizado para el rol
  template: TemplateRef<any>; // Plantilla para el rol
  icon: string;
  incomplete?: boolean;
}

@Component({
  selector: 'app-person-profile',
  standalone: true,
  imports: [
    CommonModule,
    MatSnackBarModule,
    MatTabsModule,
    AvatarComponent,
    RolesComponent,
    MatProgressSpinnerModule,
    PersonProfileTabComponent,
    UserProfileTabComponent,
    PatientProfileTabComponent,
    DoctorProfileTabComponent,
    ReceptionistProfileTabComponent,
    NurseProfileTabComponent,
    MatIconModule,
    MatTooltipModule,
    MatButtonModule,
    HasRoleDirective,
  ],
  templateUrl: './person-profile.component.html',
  styleUrl: './person-profile.component.css',
})
export class PersonProfileComponent implements OnInit, OnDestroy {
  @ViewChild('userTemplate', { static: true }) userTemplate!: TemplateRef<any>;
  @ViewChild('patientTemplate', { static: true })
  patientTemplate!: TemplateRef<any>;
  @ViewChild('doctorTemplate', { static: true })
  doctorTemplate!: TemplateRef<any>;
  @ViewChild('receptionistTemplate', { static: true })
  receptionistTemplate!: TemplateRef<any>;
  @ViewChild('nurseTemplate', { static: true })
  nurseTemplate!: TemplateRef<any>;

  @Input() personId: string = '';
  private destroy$ = new Subject<void>();

  private readonly personService = inject(PersonHttpService);
  private readonly location = inject(Location);
  private snackbarService = inject(SnackbarService);
  private readonly dialog = inject(MatDialog);
  private readonly authService = inject(AuthService);
  public person!: Person;

  roleTabs: RoleTab[] = [];

  ngOnInit(): void {
    this.getPersonProfile();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private async getPersonProfile(): Promise<void> {
    try {
      const person = await lastValueFrom(
        this.personService.getById(this.personId),
      );
      this.person = person;
      this.initializeTabs();
    } catch (e) {
      this.snackbarService.openSnackBar(
        'Ocurrió un error al intentar obtener el perfil',
        'OK',
        'error',
      );
      this.location.back();
    }
  }

  private initializeTabs(): void {
    let excludedRoles = ['receptionist', 'cashier', 'ceucondi']; // Se exluyen porque estos roles no tienen perfil

    if (!this.authService.validateSessionRole([Role.Admin])) {
      excludedRoles = [...excludedRoles, Role.User, Role.Doctor, Role.Nurse];
    }

    this.roleTabs = this.person.roles
      .filter((role: string) => !excludedRoles.includes(role))
      .map((role) => {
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
          /*case 'receptionist':
          label = 'Datos del recepcionista';
          template = this.receptionistTemplate; // Asegúrate de tener el template definido en el HTML
          icon = 'person_apron';
          break;*/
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
  }

  onRoleVerification(role: `${Role}`, roleIsComplete: boolean): void {
    const index = this.roleTabs.findIndex((roleTab) => roleTab.role === role);

    if (index > -1) {
      this.roleTabs[index].incomplete = !roleIsComplete;
    }
  }

  onReloadResource(): void {
    this.getPersonProfile();
  }

  openAssignRoleModal() {
    const dialogRef = this.dialog.open(AssignRoleModalComponent, {
      data: {
        currentRoles: this.person.roles,
        personId: this.person._id,
      },
      minWidth: '50wh',
    });

    dialogRef.afterClosed().pipe(takeUntil(this.destroy$)).subscribe((result) => {
      if (result?.status) {
        this.getPersonProfile();
      }
    });
  }

  onRoleRemoved() {
    void this.getPersonProfile();
  }
}
