import { inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { PersonHttpService } from '../../dashboard-people/services/person-http.service';
import { Person } from '../../shared/models/person.model';
import { SnackbarService } from '../../shared/services/snackbar.service';
import { Role } from '../enums/role.enum';
import { BehaviorSubject, lastValueFrom, Subscription } from 'rxjs';
import { RoleFormModalComponent } from '../../dashboard-people/components/role-form-modal/role-form-modal.component';

export class RoleTabHandler<T> {
  protected mainPerson!: Person;
  protected roleData!: T;
  private readonly personService = inject(PersonHttpService);
  protected readonly snackbarService = inject(SnackbarService);
  protected readonly dialog = inject(MatDialog);
  private role!: Role;
  protected roleCompletion$ = new BehaviorSubject<boolean>(false)


  constructor(role: Role) {
    this.role = role;
  }

  protected async getRelation() {
    try {
      const patient = await lastValueFrom(
        this.personService.getRelation(this.mainPerson._id, this.role)
      );
      this.roleData = patient;
      this.roleCompletion$.next(true);
    } catch (e) {
      this.roleCompletion$.next(false);
    }
  }

  get isLoading(): boolean {
    return this.personService.isLoading;
  }

  openFormDialog() {
    const dialogRef = this.dialog.open(RoleFormModalComponent, {
      data: {
        person: this.mainPerson,
        role: this.role,
      },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result?.status) {
        this.getRelation();
      }
    });
  }
}
