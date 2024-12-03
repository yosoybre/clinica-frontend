import {
  Component,
  EventEmitter,
  inject,
  Input,
  OnChanges,
  OnDestroy,
  OnInit,
  Output,
  SimpleChanges,
} from '@angular/core';
import { Person } from '../../../shared/models/person.model';
import { Patient } from '../../../shared/models/patient-model';
import { Role } from '../../../core/enums/role.enum';
import { CommonModule } from '@angular/common';
import { TableEmptyComponent } from '../../../shared/components/table-empty/table-empty.component';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RoleTabHandler } from '../../../core/classes/role-tab-handler.class';
import { Subscription } from 'rxjs/internal/Subscription';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';
import { AgePipe } from '../../../shared/pipes/age.pipe';
import { AdmissionsListComponent } from '../../../dashboard-admissions/components/admissions-list/admissions-list.component';
import { HasRoleDirective } from '../../../auth/directives/has-role.directive';
import { AuthService } from '../../../auth/services/auth.service';

@Component({
  selector: 'app-patient-profile-tab',
  standalone: true,
  imports: [
    CommonModule,
    TableEmptyComponent,
    MatProgressSpinnerModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatDividerModule,
    AgePipe,
    AdmissionsListComponent,
    HasRoleDirective
  ],
  templateUrl: './patient-profile-tab.component.html',
  styleUrl: './patient-profile-tab.component.css',
})
export class PatientProfileTabComponent
  extends RoleTabHandler<Patient>
  implements OnInit, OnChanges, OnDestroy
{
  @Input()
  set person(value: Person) {
    this.mainPerson = value;
  }

  @Output() roleCompletion = new EventEmitter<boolean>();

  private readonly authService = inject(AuthService)

  private roleSubscription!: Subscription;
  public showPersonLink = this.authService.validateSessionRole([Role.Admin])

  constructor() {
    super(Role.Patient);
  }

  get person(): Person {
    return this.mainPerson;
  }

  ngOnInit(): void {
    this.roleSubscription = this.roleCompletion$.subscribe((isComplete) => {
      this.roleCompletion.emit(isComplete);
    });
  }

  ngOnChanges({ person }: SimpleChanges): void {
    if (person && this.mainPerson) {
      this.getRelation();
    }
  }

  ngOnDestroy(): void {
    if (this.roleSubscription) {
      this.roleSubscription.unsubscribe();
    }
    this.subscriptions.forEach((subscription) => subscription.unsubscribe());
  }
}
