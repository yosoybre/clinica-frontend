import {
  Component,
  EventEmitter,
  inject,
  Input,
  OnChanges,
  Output,
  SimpleChanges,
} from '@angular/core';
import { PeopleFormHandler } from '../../../core/classes/people-form-handler.class';
import { FormResponse } from '../../../shared/models/form-response.model';
import { FormBuilder, FormsModule, ReactiveFormsModule } from '@angular/forms';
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
import { Cashier } from '../../../shared/models/cashier.model';
import { CashierHttpService } from '../../services/cashier-http.service';
@Component({
  selector: 'app-ceucondi-form',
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
  templateUrl: './ceucondi-form.component.html',
  styleUrl: './ceucondi-form.component.css',
})
export class CeucondiFormComponent
  extends PeopleFormHandler<Cashier>
  implements OnChanges
{
  @Input() personId!: string;
  @Output() formResponse = new EventEmitter<FormResponse>();
  @Output() cancelClicked = new EventEmitter<boolean>();
  public medicalSpecialities: string[] = [];

  constructor(
    private fb: FormBuilder,
    router: Router,
    route: ActivatedRoute,
    private cashierService: CashierHttpService,
  ) {
    super(cashierService, route, router);
  }

  ngOnInit(): void {
    // Este codigo salta el formulatio de Recepcionista
    this.formResponse.emit({ status: true });
    return;
    this.setForm();
    this.subscribeToEvents();
  }

  ngOnChanges({ personId }: SimpleChanges): void {
    if (personId && this.personId) {
      this.resourceId = this.personId;
      this.init(Role.Cashier);
    }
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach((subscription) => subscription.unsubscribe());
  }

  private setForm() {
    this.form = this.fb.group({});
  }

  private subscribeToEvents() {
    this.subscriptions.push(
      this.formResponse$.subscribe((response) => {
        if (response) {
          this.formResponse.emit(response);
        }
      }),
    );
    this.subscriptions.push(
      this.roleDataFound$.subscribe((data) => {
        if (data) {
          this.fillFormForEdition(data);
        }
      }),
    );
  }

  private fillFormForEdition({}: Cashier): void {
    //this.form.get('person_id')?.setValue(this.resourceId);
  }

  onCancelClick() {
    if (this.isEdition || this.router.url.includes('detail')) {
      return this.cancelClicked.emit(true);
    }

    this.onOmitClicked();
  }
}
