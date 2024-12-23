import { CommonModule, Location } from '@angular/common';
import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule, Router, ActivatedRoute } from '@angular/router';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { GeneralStatusComponent } from '../../../shared/components/general-status/general-status.component';
import { lastValueFrom, Subject, takeUntil } from 'rxjs';
import { SnackbarService } from '../../../shared/services/snackbar.service';
import { MatDividerModule } from '@angular/material/divider';
import { MatDialog } from '@angular/material/dialog';
import { FormModalComponent } from '../../../shared/components/form-modal/form-modal.component';
import { AdmissionFormComponent } from '../../components/admission-form/admission-form.component';
import { AdmissionHttpService } from '../../services/admission-http.service';
import { Admission } from '../../../shared/models/admission.model';
import { AdmissionDischargeModalComponent } from '../../components/admission-discharge-modal/admission-discharge-modal.component';
import { MatTabsModule } from '@angular/material/tabs';
import { InventoryListComponent } from '../../../dashboard-inventory/components/inventory-list/inventory-list.component';
import { OrdersListComponent } from '../../../dashboard-orders/components/orders-list/orders-list.component';
import { OrderHttpService } from '../../../dashboard-orders/services/order-http.service';
import { LabAnalysis } from '../../../shared/models/lab-analysis.model';
import { TableEmptyComponent } from '../../../shared/components/table-empty/table-empty.component';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { ShortIdPipe } from '../../../shared/pipes/short-id.pipe';
import { AuthService } from '../../../auth/services/auth.service';
import { Role } from '../../../core/enums/role.enum';
import { HasRoleDirective } from '../../../auth/directives/has-role.directive';

@Component({
  selector: 'app-dashboard-admission-detail-page',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    AdmissionFormComponent,
    MatIconModule,
    MatButtonModule,
    RouterModule,
    MatProgressSpinnerModule,
    GeneralStatusComponent,
    MatDividerModule,
    MatTabsModule,
    InventoryListComponent,
    OrdersListComponent,
    TableEmptyComponent,
    MatTableModule,
    ShortIdPipe,
    HasRoleDirective,
  ],
  templateUrl: './dashboard-admission-detail-page.component.html',
  styleUrl: './dashboard-admission-detail-page.component.css',
})
export class DashboardAdmissionDetailPageComponent
  implements OnInit, OnDestroy
{
  admission!: Admission;
  private destroy$ = new Subject<void>();
  private readonly dialog = inject(MatDialog);
  public totalAmount: number | null = null;
  public analyses: LabAnalysis[] = []
  public loadingAnalyses = false;
  public analysesDisplayedColumns: string[] = ['analysis_id', 'name'];
  public analysesDataSource: MatTableDataSource<LabAnalysis> = new MatTableDataSource();
  public hasAdminRole = this.authService.validateSessionRole([Role.Admin])
  public canFinishAdmission = false;

  constructor(
    private readonly router: Router,
    private readonly snackbarService: SnackbarService,
    private readonly admissionService: AdmissionHttpService,
    private readonly orderService: OrderHttpService,
    private readonly location: Location,
    private route: ActivatedRoute,
    private readonly authService: AuthService
  ) {}

  ngOnInit(): void {
    this.route.paramMap.pipe(takeUntil(this.destroy$)).subscribe((params) => {
      this.getDetails(params.get('id') || '');
    });

    if(this.hasAdminRole) {
      this.analysesDisplayedColumns.push('price')
    }

  }

  ngOnDestroy(): void {
    // Completa el Subject para liberar las suscripciones pendientes
    this.destroy$.next();
    this.destroy$.complete();
  }

  public navigateToList() {
    this.router.navigate(['dashboard', 'admissions']);
  }

  public goBack() {
    this.location.back();
  }

  public openFormEditionModal() {
    const dialogRef = this.dialog.open(FormModalComponent, {
      data: {
        id: this.admission._id,
        type: 'admission',
      },
    });

    dialogRef.afterClosed().pipe(takeUntil(this.destroy$)).subscribe((result) => {
      if (result?.status) {
        this.getDetails(result?.data?._id);
      }
    });
  }

  public openDischargeModal() {
    if(!this.canFinishAdmission) return;

    const dialogRef = this.dialog.open(AdmissionDischargeModalComponent, {
      data: {
        admission: this.admission,
      },
      minWidth: '50wh',
    });

    dialogRef.afterClosed().pipe(takeUntil(this.destroy$)).subscribe((result) => {
      if (result?.status) {
        this.getDetails(result?.data?._id);
      }
    });
  }

  public get isLoading(): boolean {
    return this.admissionService.isLoading;
  }

  private async getDetails(id: string): Promise<void> {
    try {
      const res = await lastValueFrom(this.admissionService.getById(id));
      this.admission = res;
      await this.getTotal();
      await this.getAnalyses();
      await this.getordersByStatus()
    } catch (e) {
      // @ts-ignore
      const message = e?.error?.message || 'No fue posible obtener el detalle';
      this.snackbarService.openSnackBar(message, 'OK', 'error');
    }
  }

  private async getordersByStatus(): Promise<void> {
    try {
      const count = await lastValueFrom(this.admissionService.countOrdersByStatus(this.admission._id, ['created', 'pending']));
      this.canFinishAdmission = count === 0
    } catch (e) {
      // @ts-ignore
      const message = e?.error?.message || 'No fue posible obtener el detalle';
      //this.snackbarService.openSnackBar(message, 'OK', 'error');
    }
  }

  private async getAnalyses(): Promise<void> {
    this.loadingAnalyses = true;
    try {
      const res = await lastValueFrom(this.admissionService.getAnalyses(this.admission._id)) 
      if(res?.data) {
        this.analyses = res.data;
        this.analysesDataSource = new MatTableDataSource(this.analyses);
      }
    } catch(e: any) {

    }
    this.loadingAnalyses = false;
  }

  private async getTotal(): Promise<void> {
    if(!this.hasAdminRole) {
      return;
    }
    try {
      const res = await lastValueFrom(this.orderService.getTotalOfAdmission(this.admission._id)) 
      if(res?.total) {
        this.totalAmount = res.total;
      }
    } catch(e: any) {

    }
  }
}
