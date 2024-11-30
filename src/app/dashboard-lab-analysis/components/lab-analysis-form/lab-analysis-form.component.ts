import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnDestroy,
  Output,
  SimpleChanges,
} from '@angular/core';
import { LabAnalysisHttpService } from '../../services/lab-analysis-http.service';
import {
  FormBuilder,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { FormHandler } from '../../../core/classes/form-handler.class';
import { FormResponse } from '../../../shared/models/form-response.model';
import { LabAnalysis } from '../../../shared/models/lab-analysis.model';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatRadioModule } from '@angular/material/radio';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-lab-analysis-form',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatDatepickerModule,
    MatRadioModule,
    MatProgressSpinnerModule,
  ],
  templateUrl: './lab-analysis-form.component.html',
  styleUrl: './lab-analysis-form.component.css',
})
export class LabAnalysisFormComponent
  extends FormHandler<LabAnalysis>
  implements OnChanges, OnDestroy
{
  @Input() id!: string;
  @Output() formResponse = new EventEmitter<FormResponse>();
  @Output() cancelClicked = new EventEmitter<boolean>();

  constructor(
    private fb: FormBuilder,
    router: Router,
    route: ActivatedRoute,
    roomService: LabAnalysisHttpService
  ) {
    super(roomService, route, router);
  }

  ngOnInit(): void {
    this.setForm();
    this.subscribeToEvents();
  }

  ngOnChanges({ id }: SimpleChanges): void {
    if (id && this.id) {
      this.resourceId = this.id;
      this.init();
    }
  }

  ngOnDestroy(): void {
    if (this.formResponseSubscription) {
      this.formResponseSubscription.unsubscribe();
    }
    if (this.dataSubscription) {
      this.dataSubscription.unsubscribe();
    }
  }

  private setForm() {
    this.form = this.fb.group({
      name: ['', [Validators.required]],
      price: [''],
    });
  }

  private subscribeToEvents() {
    this.formResponseSubscription = this.formResponse$.subscribe((response) => {
      if (response) {
        this.formResponse.emit(response);
      }
    });
    this.dataSubscription = this.dataFound$.subscribe((data) => {
      if (data) {
        this.fillFormForEdition(data);
      }
    });
  }

  private fillFormForEdition({ name, price }: LabAnalysis): void {
    this.form.get('name')?.setValue(name);
    this.form.get('price')?.setValue(price);
  }

  onCancelClick() {
    this.cancelClicked.emit(true);
  }
}
