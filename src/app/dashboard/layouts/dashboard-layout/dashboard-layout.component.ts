import { Component, OnDestroy, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { MatSidenavModule } from '@angular/material/sidenav';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { MatListModule } from '@angular/material/list';
import { MatIcon, MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatToolbarModule } from '@angular/material/toolbar';
import { AvatarComponent } from '../../../shared/components/avatar/avatar.component';
import { SideMenuComponent } from '../../components/side-menu/side-menu.component';
import { DashboardBreadcrumbsComponent } from '../dashboard-breadcrumbs/dashboard-breadcrumbs.component';
import { MatDividerModule } from '@angular/material/divider';
import { AuthService } from '../../../auth/services/auth.service';
import { Profile } from '../../../shared/models/profile.model';
import { takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';
import { RolesComponent } from '../../../shared/components/roles/roles.component';
import { Role } from '../../../core/enums/role.enum';

@Component({
  selector: 'app-dashboard-layout',
  standalone: true,
  imports: [
    RouterModule,
    MatSidenavModule,
    MatDividerModule,
    MatListModule,
    MatIconModule,
    MatButtonModule,
    MatMenuModule,
    MatToolbarModule,
    AvatarComponent,
    SideMenuComponent,
    DashboardBreadcrumbsComponent,
    RolesComponent
  ],
  templateUrl: './dashboard-layout.component.html',
  styleUrl: './dashboard-layout.component.scss',
})
export class DashboardLayoutComponent implements OnInit, OnDestroy {
  isSmallScreen = false;
  profile: Profile | null = null!;
  private destroy$ = new Subject<void>();

  constructor(
    private breakpointObserver: BreakpointObserver,
    private readonly authService: AuthService
  ) {}

  ngOnInit(): void {
    this.profile = this.authService.userProfile;

    this.breakpointObserver
      .observe([Breakpoints.Handset, Breakpoints.Tablet]).pipe(takeUntil(this.destroy$))
      .subscribe((result) => {
        this.isSmallScreen = result.matches;

        // Cambia el modo y apertura del drawer basado en la resolución
        const drawer = document.querySelector('mat-drawer');
        if (drawer) {
          drawer.setAttribute('mode', this.isSmallScreen ? 'over' : 'side');
          if (this.isSmallScreen) {
            drawer.setAttribute('opened', 'false');
          } else {
            drawer.setAttribute('opened', 'true');
          }
        }
      });
  }

  ngOnDestroy(): void {
    // Completa el Subject para liberar las suscripciones pendientes
    this.destroy$.next();
    this.destroy$.complete();
  }

  public logout() {
    this.authService.logout();
  }

  get Role(): typeof Role {
    return Role
  }

  get userRoles(): Role[] {
    return (this.profile?.person?.roles || []).filter(role => role !== Role.User)
  }
}
