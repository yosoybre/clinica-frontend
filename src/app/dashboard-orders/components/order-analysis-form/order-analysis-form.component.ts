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
import { OrderAnalysis } from '../../../shared/models/order.model';
import { ShortIdPipe } from '../../../shared/pipes/short-id.pipe';
import { CommonModule } from '@angular/common';
import { MatInputModule } from '@angular/material/input';
import { TableEmptyComponent } from '../../../shared/components/table-empty/table-empty.component';
import { LabAnalysis } from '../../../shared/models/lab-analysis.model';

@Component({
  selector: 'app-order-analysis-form',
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
  ],
  templateUrl: './order-analysis-form.component.html',
  styleUrl: './order-analysis-form.component.css',
})
export class OrderAnalysisFormComponent
  implements OnInit, OnChanges, OnDestroy
{
  @Input() analysis!: FormArray;
  @Output() analysisChanged = new EventEmitter<void>();

  private destroy$ = new Subject<void>(); // Usado para completar las suscripciones

  displayedColumns: string[] = [
    'id',
    'name',
    'price',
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
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  addAnalysis(analysis: LabAnalysis) {
    const newAnalysis = this.fb.group({
      analysis_id: [analysis._id, Validators.required],
      price: [analysis.price, [Validators.required, Validators.min(0)]],
      name: [analysis.name, Validators.required],
    });

    this.analysis.push(newAnalysis);
    this.updateTable();
    this.analysisChanged.emit();    
  }

  removeAnalysis(index: number) {
    this.analysis.removeAt(index);
    this.updateTable();
    this.analysisChanged.emit();
  }

  getAnalysisGroup(index: number): FormGroup {
    return this.analysis.at(index) as FormGroup;
  }

  async openAnalysisList() {
    const dialogRef = this.dialog.open(SelectableListModalComponent, {
      data: {
        listType: 'analysis',
        filter: this.getFilters(),
      },
      minWidth: '90vw',
      maxWidth: '95vw',
      minHeight: '90vh',
    });

    try {
      const result = await lastValueFrom(dialogRef.afterClosed());
      if (result) {
        this.addAnalysis(result?.item);
      }
    } catch (error) {
      console.error('Error al cerrar el diálogo:', error);
    }
  }

  private getFilters(): object {
    const analysisIds = this.analysis.value.map(
      (analysis: OrderAnalysis) => analysis.analysis_id,
    );

    return {
      _id: { $nin: analysisIds },
    };
  }

  private updateTable() {
    // Actualizamos el dataSource con los controles actuales del FormArray
    this.dataSource.data = this.analysis.controls as FormGroup[];
  }

  get total(): number {
    return this.analysis.controls.reduce((sum, control) => {
      const total = control.get('price')?.value || 0;
      return sum + total;
    }, 0);
  }
  
}
