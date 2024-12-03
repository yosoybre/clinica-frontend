import {
  Component,
  EventEmitter,
  inject,
  Input,
  OnChanges,
  OnDestroy,
  OnInit,
  Output,
} from '@angular/core';
import {
  FormArray,
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { lastValueFrom, Subject, take, takeUntil } from 'rxjs';
import { SelectableListModalComponent } from '../../../shared/components/selectable-list-modal/selectable-list-modal.component';
import { Product } from '../../../shared/models/product.model';
import { OrderProduct } from '../../../shared/models/order.model';
import { ShortIdPipe } from '../../../shared/pipes/short-id.pipe';
import { CommonModule } from '@angular/common';
import { MatInputModule } from '@angular/material/input';
import { TableEmptyComponent } from '../../../shared/components/table-empty/table-empty.component';
import { AuthService } from '../../../auth/services/auth.service';
import { Role } from '../../../core/enums/role.enum';
import { HasRoleDirective } from '../../../auth/directives/has-role.directive';

@Component({
  selector: 'app-order-products-form',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatIconModule,
    MatButtonModule,
    ReactiveFormsModule,
    ShortIdPipe,
    FormsModule,
    ReactiveFormsModule,
    MatInputModule,
    TableEmptyComponent,
    HasRoleDirective,
  ],
  templateUrl: './order-products-form.component.html',
  styleUrl: './order-products-form.component.css',
})
export class OrderProductsFormComponent
  implements OnInit, OnChanges, OnDestroy
{
  @Input() products!: FormArray;
  @Output() productsChanged = new EventEmitter<void>();

  private destroy$ = new Subject<void>(); // Usado para completar las suscripciones
  private readonly authService = inject(AuthService);

  displayedColumns: string[] = [
    'id',
    'code',
    'name',
    'description',
    'quantity',
    ...(this.authService.validateSessionRole([Role.Admin])
      ? ['price', 'total']
      : []),
    'actions',
  ];
  dataSource = new MatTableDataSource<FormGroup>([]);
  private readonly dialog = inject(MatDialog);

  constructor(private fb: FormBuilder) {}

  ngOnChanges() {
    this.updateTable();
  }

  ngOnInit() {
    this.updateTable();

    this.products.valueChanges.pipe(takeUntil(this.destroy$)).subscribe(() => {
      this.productsChanged.emit();
    });
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  addProduct(product: Product) {
    const newProduct = this.fb.group({
      product_id: [product._id, Validators.required],
      code: [product.code],
      quantity: [
        1,
        [Validators.required, Validators.min(1), Validators.max(product.stock)],
      ],
      price: [
        product.sale_price,
        [
          ...(this.authService.validateSessionRole([Role.Admin])
            ? [Validators.required]
            : []),
          Validators.min(0),
        ],
      ],
      total: [
        product.sale_price,
        [
          ...(this.authService.validateSessionRole([Role.Admin])
            ? [Validators.required]
            : []),
          Validators.min(0),
        ],
      ],
      name: [product.name, Validators.required],
      description: [product.description],
    });

    this.products.push(newProduct);
    this.updateTable();
    this.productsChanged.emit();

    // Escucha cambios en la cantidad y actualiza el total
    newProduct
      .get('quantity')!
      .valueChanges.pipe(takeUntil(this.destroy$))
      .subscribe((quantity) => {
        const price = newProduct.get('price')!.value || 0;
        newProduct
          .get('total')!
          .setValue(price * (quantity || 0), { emitEvent: false });
      });
  }

  removeProduct(index: number) {
    this.products.removeAt(index);
    this.updateTable();
    this.productsChanged.emit();
  }

  getProductGroup(index: number): FormGroup {
    return this.products.at(index) as FormGroup;
  }

  async openProductsList() {
    const dialogRef = this.dialog.open(SelectableListModalComponent, {
      data: {
        listType: 'product',
        filter: this.getFilters(),
      },
      minWidth: '90vw',
      maxWidth: '95vw',
      minHeight: '90vh',
    });

    try {
      const result = await lastValueFrom(dialogRef.afterClosed());
      if (result) {
        this.addProduct(result?.item);
      }
    } catch (error) {
      console.error('Error al cerrar el diálogo:', error);
    }
  }

  private getFilters(): object {
    const productIds = this.products.value.map(
      (product: OrderProduct) => product.product_id,
    );

    return {
      _id: { $nin: productIds },
      stock: { $gt: 0 },
    };
  }

  private updateTable() {
    // Actualizamos el dataSource con los controles actuales del FormArray
    this.dataSource.data = this.products.controls as FormGroup[];
  }

  get total(): number {
    return this.products.controls.reduce((sum, control) => {
      const total = control.get('total')?.value || 0;
      return sum + total;
    }, 0);
  }
}
