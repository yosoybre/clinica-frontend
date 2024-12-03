import { Component, inject, OnInit } from '@angular/core';
import { AdmissionHttpService } from '../../../dashboard-admissions/services/admission-http.service';
import { Admission } from '../../../shared/models/admission.model';
import { lastValueFrom } from 'rxjs';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../../auth/services/auth.service';
import { Role } from '../../../core/enums/role.enum';
import { ShortIdPipe } from '../../../shared/pipes/short-id.pipe';

@Component({
  selector: 'app-widget-last-admissions',
  standalone: true,
  imports: [CommonModule, RouterModule, ShortIdPipe],
  templateUrl: './widget-last-admissions.component.html',
  styleUrl: './widget-last-admissions.component.css',
})
export class WidgetLastAdmissionsComponent implements OnInit {
  private readonly admissionService = inject(AdmissionHttpService);
  private readonly authService = inject(AuthService);
  public admissionsList: Admission[] = [];
  public hasAdminRole = this.authService.validateSessionRole([Role.Admin]);
  public hasNurseRole = this.authService.validateSessionRole([Role.Nurse]);

  ngOnInit(): void {
    this.getList();
  }

  private async getList() {
    try {
      const res = await lastValueFrom(
        this.admissionService.getAll({
          limit: 5,
          sortBy: 'admissioned_at',
          order: 'desc',
        }),
      );
      this.admissionsList = res.data;
    } catch (e: any) {}
  }
}
