import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnDestroy,
  OnInit,
  Output,
  SimpleChanges,
} from '@angular/core';
import { Subscription } from 'rxjs';
import { Role } from '../../../core/enums/role.enum';
import { Person } from '../../../shared/models/person.model';
import { RoleTabHandler } from '../../../core/classes/role-tab-handler.class';
import { CommonModule } from '@angular/common';
import { TableEmptyComponent } from '../../../shared/components/table-empty/table-empty.component';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Nurse } from '../../../shared/models/nurse.model.';
import { HasRoleDirective } from '../../../auth/directives/has-role.directive';

@Component({
  selector: 'app-nurse-profile-tab',
  standalone: true,
  imports: [
    CommonModule,
    TableEmptyComponent,
    MatProgressSpinnerModule,
    MatButtonModule,
    MatIconModule,
    HasRoleDirective
  ],
  templateUrl: './nurse-profile-tab.component.html',
  styleUrl: './nurse-profile-tab.component.css',
})
export class NurseProfileTabComponent
  extends RoleTabHandler<Nurse>
  implements OnInit, OnChanges, OnDestroy
{
  @Input()
  set person(value: Person) {
    this.mainPerson = value;
  }

  @Output() roleCompletion = new EventEmitter<boolean>();

  private roleSubscription!: Subscription;

  constructor() {
    super(Role.Nurse);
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
