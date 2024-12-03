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
import { CatalogHttpService } from '../../../shared/services/catalog-http.service';
import { Role } from '../../../core/enums/role.enum';
import { Receptionist } from '../../../shared/models/receptionist.model';
import { ReceptionistHttpService } from '../../services/receptionist-http.service';
@Component({
  selector: 'app-receptionist-form',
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
  templateUrl: './receptionist-form.component.html',
  styleUrl: './receptionist-form.component.css',
})
export class ReceptionistFormComponent
  extends PeopleFormHandler<Receptionist>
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
    private receptionistService: ReceptionistHttpService,
  ) {
    super(receptionistService, route, router);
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
      this.init(Role.Receptionist);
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

  private fillFormForEdition({}: Receptionist): void {
    //this.form.get('person_id')?.setValue(this.resourceId);
  }

  onCancelClick() {
    if (this.isEdition || this.router.url.includes('detail')) {
      return this.cancelClicked.emit(true);
    }

    this.onOmitClicked();
  }
}
