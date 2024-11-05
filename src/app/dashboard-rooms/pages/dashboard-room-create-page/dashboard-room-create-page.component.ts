import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { Location } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { RoomFormComponent } from '../../components/room-form/room-form.component';
import { FormResponse } from '../../../shared/models/form-response.model';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-dashboard-room-create-page',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    RoomFormComponent,
    MatIconModule,
    MatButtonModule,
    RouterModule,
  ],
  templateUrl: './dashboard-room-create-page.component.html',
  styleUrl: './dashboard-room-create-page.component.css',
})
export class DashboardRoomCreatePageComponent {
  constructor(private location: Location, private readonly router: Router) {}

  goBack() {
    this.location.back();
  }

  handleFormResponse(response: FormResponse) {
    if (response.status) {
      this.navigateToProfile(response.data?._id || '');
    }
  }

  private navigateToProfile(resourceId:string) {
    this.router.navigate([
      'dashboard',
      'rooms',
      resourceId,
      'detail',
    ]);
  }

  
}
