import { CommonModule } from '@angular/common';
import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ConfirmationDialogService } from '../../../shared/services/confirmation-dialog.service';
import { Router } from '@angular/router';
import { PatientHttpService } from '../../../dashboard-people/services/patient-http.service';
import { lastValueFrom, Subject, takeUntil } from 'rxjs';
import { OrderStatus } from '../../../shared/models/order.model';
import { OrderHttpService } from '../../../dashboard-orders/services/order-http.service';
import { RoomStatus } from '../../../shared/models/room.model';
import { RoomHttpService } from '../../../dashboard-rooms/services/room-http.service';
import { AdmissionHttpService } from '../../../dashboard-admissions/services/admission-http.service';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration, ChartOptions } from 'chart.js';
import { WidgetLastAdmissionsComponent } from '../../components/widget-last-admissions/widget-last-admissions.component';
import { WidgetLastOrdersComponent } from '../../components/widget-last-orders/widget-last-orders.component';
import { HasRoleDirective } from '../../../auth/directives/has-role.directive';

@Component({
  selector: 'app-dashboard-home-page',
  standalone: true,
  imports: [
    CommonModule,
    MatIconModule,
    MatButtonModule,
    BaseChartDirective,
    WidgetLastAdmissionsComponent,
    WidgetLastOrdersComponent,
    HasRoleDirective,
  ],
  templateUrl: './dashboard-home-page.component.html',
  styleUrl: './dashboard-home-page.component.css',
})
export class DashboardHomePageComponent implements OnInit, OnDestroy {
  private readonly confirmationDialogService = inject(
    ConfirmationDialogService,
  );
  private readonly router = inject(Router);
  private readonly patientService = inject(PatientHttpService);
  private readonly orderService = inject(OrderHttpService);
  private readonly roomService = inject(RoomHttpService);
  private readonly admissionService = inject(AdmissionHttpService);
  private destroy$ = new Subject<void>();

  public totalPatients = 0;
  public totalAdmissionsToday = 0;
  public ordersCount: { status: OrderStatus; count: number }[] = [];
  public roomsCount: { status: RoomStatus; count: number }[] = [];

  public ordersChartIsReady = false;
  public admissionsChartIsReady = false;

  public admissionsChartLegend = true;
  public admissionsChartPlugins = [];

  public admissionsChartData: ChartConfiguration<any>['data'] = {
    labels: ['2006', '2007', '2008', '2009', '2010', '2011', '2012'],
    datasets: [
      { data: [65, 59, 80, 81, 56, 55, 40], label: 'Series A' },
      { data: [28, 48, 40, 19, 86, 27, 90], label: 'Series B' },
    ],
  };

  public admissionsChartOptions: ChartConfiguration<any>['options'] = {
    responsive: true,
  };

  // Pie
  public ordersChartOptions: ChartOptions<'pie'> = {
    responsive: true,
  };
  public ordersChartLabels: string[] = [
    'Creadas',
    'Pendientes',
    'Completadas',
    'Canceladas',
  ];
  public orderChartDatasets = [
    {
      data: [0, 0, 0, 0],
    },
  ];
  public orderChartLegend = true;
  public orderChartPlugins = [];

  ngOnInit(): void {
    this.getData();
  }

  ngOnDestroy(): void {
    // Completa el Subject para liberar las suscripciones pendientes
    this.destroy$.next();
    this.destroy$.complete();
  }

  requestGoToCreate(path: string[]) {
    this.openConfirmation(
      '¿Crear nuevo registro?',
      'Antes de crear un registro, por favor verifique que no existe, esta confirmación ayuda a no crear registros duplicados.',
      'Sí, crear nuevo',
      'Voy a buscar',
      () => this.navigate(path),
    );
  }

  openConfirmation(
    title: string,
    message: string,
    confirmText: string,
    cancelText: string,
    actionConfirm?: () => any,
  ): void {
    this.confirmationDialogService
      .confirm({
        title,
        message,
        confirmText,
        cancelText,
      })
      .pipe(takeUntil(this.destroy$))
      .subscribe((confirmed) => {
        if (confirmed && actionConfirm) {
          actionConfirm();
        }
      });
  }

  navigate = (path: string[]) => {
    let mainPath = `dashboard`;
    return this.router.navigate([mainPath, ...path]);
  };

  private async getData() {
    try {
      const res = await lastValueFrom(this.orderService.count());
      this.ordersCount = res.data;
      this.setOrdersPieChart();
    } catch (e: any) {}

    try {
      const res = await lastValueFrom(this.admissionService.countLastMonths());
      this.setAdmissionsChart(res.datasets);
    } catch (e: any) {}

    try {
      const res = await lastValueFrom(this.roomService.count());
      this.roomsCount = res.data;
    } catch (e: any) {}

    try {
      const res = await lastValueFrom(this.admissionService.countByToday());
      this.totalAdmissionsToday = res.data.count;
    } catch (e: any) {}
  }

  public get pendingOrdersCount(): number {
    return (
      this.ordersCount.find(({ status }) => status === 'pending')?.count || 0
    );
  }

  public get canceledOrdersCount(): number {
    return (
      this.ordersCount.find(({ status }) => status === 'pending')?.count || 0
    );
  }

  public get completedOrdersCount(): number {
    return (
      this.ordersCount.find(({ status }) => status === 'pending')?.count || 0
    );
  }

  public get createdOrdersCount(): number {
    return (
      this.ordersCount.find(({ status }) => status === 'created')?.count || 0
    );
  }

  public get occuppiedRooms(): number {
    return (
      this.roomsCount.find(({ status }) => status === 'occupied')?.count || 0
    );
  }

  public get availableRooms(): number {
    return (
      this.roomsCount.find(({ status }) => status === 'available')?.count || 0
    );
  }

  private setOrdersPieChart() {
    this.orderChartDatasets = [
      {
        data: [
          this.createdOrdersCount,
          this.pendingOrdersCount,
          this.completedOrdersCount,
          this.canceledOrdersCount,
        ],
      },
    ];
    this.ordersChartIsReady = true;
  }

  private setAdmissionsChart(datasets: any[]) {
    this.admissionsChartData = {
      labels: this.getLast4Months(), // Obtener los últimos 4 meses
      datasets,
    };
    this.admissionsChartIsReady = true;
  }

  private getLast4Months() {
    const today = new Date();

    // Array para almacenar los nombres de los meses
    const monthNames = [
      'Ene',
      'Feb',
      'Mar',
      'Abr',
      'May',
      'Jun',
      'Jul',
      'Ago',
      'Sep',
      'Oct',
      'Nov',
      'Dic',
    ];

    // Generar los últimos 4 meses (incluyendo el actual)
    const months = [];

    // Agregar los últimos 4 meses a la lista de meses
    for (let i = 3; i >= 0; i--) {
      const month = new Date(today);
      month.setMonth(today.getMonth() - i); // Restamos i meses
      months.push(monthNames[month.getMonth()]); // Agregamos el nombre del mes
    }

    return months;
  }
}
