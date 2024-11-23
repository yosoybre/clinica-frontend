import { CommonModule } from '@angular/common';
import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnDestroy,
  Output,
  SimpleChanges,
} from '@angular/core';
import {
  FormsModule,
  ReactiveFormsModule,
  FormBuilder,
  Validators,
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatRadioModule } from '@angular/material/radio';
import { Router, ActivatedRoute } from '@angular/router';
import { FormHandler } from '../../../core/classes/form-handler.class';
import { FormResponse } from '../../../shared/models/form-response.model';
import { Product } from '../../../shared/models/product.model';
import { ProductHttpService } from '../../services/product-http.service';

@Component({
  selector: 'app-product-form',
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
  templateUrl: './product-form.component.html',
  styleUrl: './product-form.component.css',
})
export class ProductFormComponent
  extends FormHandler<Product>
  implements OnChanges, OnDestroy
{
  @Input() id!: string;
  @Output() formResponse = new EventEmitter<FormResponse>();
  @Output() cancelClicked = new EventEmitter<boolean>();

  constructor(
    private fb: FormBuilder,
    router: Router,
    route: ActivatedRoute,
    productService: ProductHttpService,
  ) {
    super(productService, route, router);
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
      code: [''],
      name: ['', Validators.required],
      description: [''],
      price: ['', [Validators.required, Validators.min(0)]],
      sale_price: ['', [Validators.required, Validators.min(0)]],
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

  private fillFormForEdition({
    code,
    name,
    description,
    price,
    sale_price,
  }: Product): void {
    this.form.get('code')?.setValue(code);
    this.form.get('name')?.setValue(name);
    this.form.get('description')?.setValue(description);
    this.form.get('price')?.setValue(price);
    this.form.get('sale_price')?.setValue(sale_price);
  }

  onCancelClick() {
    this.cancelClicked.emit(true);
  }
}
