import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { PeopleListComponent } from '../../components/people-list/people-list.component';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-dashboard-people-page',
  standalone: true,
  imports: [CommonModule, PeopleListComponent, MatCardModule],
  templateUrl: './dashboard-people-page.component.html',
  styleUrl: './dashboard-people-page.component.css'
})
export class DashboardPeoplePageComponent {
}
