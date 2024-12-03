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
import { Doctor } from '../../../shared/models/doctor.model';
import { AdmissionsListComponent } from '../../../dashboard-admissions/components/admissions-list/admissions-list.component';
import { HasRoleDirective } from '../../../auth/directives/has-role.directive';

@Component({
  selector: 'app-doctor-profile-tab',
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
  templateUrl: './doctor-profile-tab.component.html',
  styleUrl: './doctor-profile-tab.component.css',
})
export class DoctorProfileTabComponent
  extends RoleTabHandler<Doctor>
  implements OnInit, OnChanges, OnDestroy
{
  @Input()
  set person(value: Person) {
    this.mainPerson = value;
  }

  @Output() roleCompletion = new EventEmitter<boolean>();

  private roleSubscription!: Subscription;

  constructor() {
    super(Role.Doctor);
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

  get person(): Person {
    return this.mainPerson;
  }
}
