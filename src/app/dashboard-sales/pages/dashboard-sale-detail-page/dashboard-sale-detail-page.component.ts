import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDialog } from '@angular/material/dialog';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { RouterModule, Router, ActivatedRoute } from '@angular/router';
import { Subject, takeUntil, lastValueFrom, Observable } from 'rxjs';
import { HasRoleDirective } from '../../../auth/directives/has-role.directive';
import { AuthService } from '../../../auth/services/auth.service';
import { Role } from '../../../core/enums/role.enum';
import { AdmissionsListComponent } from '../../../dashboard-admissions/components/admissions-list/admissions-list.component';
import { FormModalComponent } from '../../../shared/components/form-modal/form-modal.component';
import { GeneralStatusComponent } from '../../../shared/components/general-status/general-status.component';
import { Sale } from '../../../shared/models/sale.model';
import { SnackbarService } from '../../../shared/services/snackbar.service';
import { SaleFormComponent } from '../../components/sale-form/sale-form.component';
import { SaleHttpService } from '../../services/sale-http.service';
import { ShortIdPipe } from '../../../shared/pipes/short-id.pipe';
import { MatMenuModule } from '@angular/material/menu';

@Component({
  selector: 'app-dashboard-sale-detail-page',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    SaleFormComponent,
    MatIconModule,
    MatButtonModule,
    RouterModule,
    MatProgressSpinnerModule,
    GeneralStatusComponent,
    MatDividerModule,
    AdmissionsListComponent,
    HasRoleDirective,
    ShortIdPipe,
    MatMenuModule,
  ],
  templateUrl: './dashboard-sale-detail-page.component.html',
  styleUrl: './dashboard-sale-detail-page.component.css',
})
export class DashboardSaleDetailPageComponent implements OnInit, OnDestroy {
  sale!: Sale;
  private destroy$ = new Subject<void>();
  private readonly dialog = inject(MatDialog);
  public showPeopleLinks = this.authService.validateSessionRole([Role.Admin]);
  public hasAdminRole = this.authService.validateSessionRole([Role.Admin]);

  constructor(
    private readonly router: Router,
    private readonly snackbarService: SnackbarService,
    private readonly saleService: SaleHttpService,
    private route: ActivatedRoute,
    private readonly location: Location,
    private readonly authService: AuthService,
  ) {}

  ngOnInit(): void {
    this.route.paramMap.pipe(takeUntil(this.destroy$)).subscribe((params) => {
      this.getDetails(params.get('id') || '');
    });
  }

  ngOnDestroy(): void {
    // Completa el Subject para liberar las suscripciones pendientes
    this.destroy$.next();
    this.destroy$.complete();
  }

  public navigateToList() {
    this.router.navigate(['dashboard', 'sales']);
  }

  public goBack() {
    this.location.back();
  }

  public openFormEditionModal() {
    const dialogRef = this.dialog.open(FormModalComponent, {
      data: {
        id: this.sale._id,
        type: 'sale',
      },
    });

    dialogRef
      .afterClosed()
      .pipe(takeUntil(this.destroy$))
      .subscribe((result) => {
        if (result?.status) {
          this.getDetails(result?.data?._id);
        }
      });
  }

  public get isLoading(): boolean {
    return this.saleService.isLoading;
  }

  private async getDetails(id: string): Promise<void> {
    try {
      const res = await lastValueFrom(this.saleService.getById(id));
      this.sale = res;
    } catch (e) {
      // @ts-ignore
      const message = e?.error?.message || 'No fue posible obtener el detalle';
      this.snackbarService.openSnackBar(message, 'OK', 'error');
    }
  }

  async downloadReport(format: 'pdf' | 'excel'): Promise<void> {
    this.snackbarService.openSnackBar('Descargando ticket...', 'OK', 'info');

    try {
      const response: Blob = await lastValueFrom(
        this.saleService.downloadSaleReport(this.sale._id, format),
      );

      const link = document.createElement('a');
      const url = window.URL.createObjectURL(response);
      link.href = url;
      link.download = `reporte-${this.sale._id}.${format}`;
      link.click();
      window.URL.revokeObjectURL(url);
      this.snackbarService.openSnackBar(
        'Ticket descargado correctamente',
        'OK',
        'success',
      );
    } catch (error) {
      this.snackbarService.openSnackBar(
        'Error al descargar el reporte',
        'OK',
        'error',
      );
      console.error('Error al generar el reporte:', error);
    }
  }
}
