import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import {MatSidenavModule} from '@angular/material/sidenav';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { MatListModule } from '@angular/material/list';
import { MatIcon, MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatToolbarModule } from '@angular/material/toolbar';
import { AvatarComponent } from '../../../shared/components/avatar/avatar.component';
import { SideMenuComponent } from '../../components/side-menu/side-menu.component';

@Component({
  selector: 'app-dashboard-layout',
  standalone: true,
  imports: [RouterModule, MatSidenavModule, MatListModule, MatIconModule, MatButtonModule, MatMenuModule, MatToolbarModule, AvatarComponent, SideMenuComponent],
  templateUrl: './dashboard-layout.component.html',
  styleUrl: './dashboard-layout.component.scss'
})
export class DashboardLayoutComponent {
  isSmallScreen = false;

  constructor(private breakpointObserver: BreakpointObserver) {}

  ngOnInit(): void {
    this.breakpointObserver.observe([Breakpoints.Handset, Breakpoints.Tablet]).subscribe(result => {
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
}
