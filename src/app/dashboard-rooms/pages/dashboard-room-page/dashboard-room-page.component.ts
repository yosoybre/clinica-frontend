import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { RoomsListComponent } from '../../components/rooms-list/rooms-list.component';

@Component({
  selector: 'app-dashboard-room-page',
  standalone: true,
  imports: [CommonModule, MatCardModule, RoomsListComponent],
  templateUrl: './dashboard-room-page.component.html',
  styleUrl: './dashboard-room-page.component.css'
})
export class DashboardRoomPageComponent {

}
