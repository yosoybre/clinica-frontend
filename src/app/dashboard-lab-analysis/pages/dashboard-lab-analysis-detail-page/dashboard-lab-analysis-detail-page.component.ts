import { CommonModule } from '@angular/common';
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
import { Location } from '@angular/common';
import { AdmissionsListComponent } from '../../../dashboard-admissions/components/admissions-list/admissions-list.component';
import { LabAnalysis } from '../../../shared/models/lab-analysis.model';
import { LabAnalysisFormComponent } from '../../components/lab-analysis-form/lab-analysis-form.component';
import { LabAnalysisHttpService } from '../../services/lab-analysis-http.service';
@Component({
  selector: 'app-dashboard-lab-analysis-detail-page',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    LabAnalysisFormComponent,
    MatIconModule,
    MatButtonModule,
    RouterModule,
    MatProgressSpinnerModule,
    GeneralStatusComponent,
    MatDividerModule,
    AdmissionsListComponent,
  ],
  templateUrl: './dashboard-lab-analysis-detail-page.component.html',
  styleUrl: './dashboard-lab-analysis-detail-page.component.css',
})
export class DashboardLabAnalysisDetailPageComponent
  implements OnInit, OnDestroy
{
  analysis!: LabAnalysis;
  private destroy$ = new Subject<void>();
  private readonly dialog = inject(MatDialog);

  constructor(
    private readonly router: Router,
    private readonly snackbarService: SnackbarService,
    private readonly labService: LabAnalysisHttpService,
    private route: ActivatedRoute,
    private readonly location: Location,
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
    this.router.navigate(['dashboard', 'laboratory']);
  }

  public goBack() {
    this.location.back();
  }

  public openFormEditionModal() {
    const dialogRef = this.dialog.open(FormModalComponent, {
      data: {
        id: this.analysis._id,
        type: 'analysis',
      },
    });

    dialogRef.afterClosed().pipe(takeUntil(this.destroy$)).subscribe((result) => {
      if (result?.status) {
        this.getDetails(result?.data?._id);
      }
    });
  }

  public get isLoading(): boolean {
    return this.labService.isLoading;
  }

  private async getDetails(id: string): Promise<void> {
    try {
      const res = await lastValueFrom(this.labService.getById(id));
      this.analysis = res;
    } catch (e) {
      // @ts-ignore
      const message = e?.error?.message || 'No fue posible obtener el detalle';
      this.snackbarService.openSnackBar(message, 'OK', 'error');
    }
  }
}
