import { Component, inject } from '@angular/core';
import { OrderHttpService } from '../../../dashboard-orders/services/order-http.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { lastValueFrom } from 'rxjs';
import { AuthService } from '../../../auth/services/auth.service';
import { Role } from '../../../core/enums/role.enum';
import { Order } from '../../../shared/models/order.model';
import { ShortIdPipe } from '../../../shared/pipes/short-id.pipe';
import { GeneralStatusComponent } from '../../../shared/components/general-status/general-status.component';

@Component({
  selector: 'app-widget-last-orders',
  standalone: true,
  imports: [CommonModule, RouterModule, ShortIdPipe, GeneralStatusComponent],
  templateUrl: './widget-last-orders.component.html',
  styleUrl: './widget-last-orders.component.css'
})
export class WidgetLastOrdersComponent {
  private readonly orderService = inject(OrderHttpService);
  private readonly authService = inject(AuthService);
  public ordersList: Order[] = [];
  public hasAdminRole = this.authService.validateSessionRole([Role.Admin]);
  public hasNurseRole = this.authService.validateSessionRole([Role.Nurse]);

  ngOnInit(): void {
    this.getList();
  }

  private async getList() {
    try {
      const res = await lastValueFrom(
        this.orderService.getAll({
          limit: 5,
          sortBy: 'ordered_at',
          order: 'desc',
        }),
      );
      this.ordersList = res.data;
    } catch (e: any) {}
  }
}
