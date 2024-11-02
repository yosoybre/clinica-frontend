import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { Location } from '@angular/common';
import { PersonProfileComponent } from '../../components/person-profile/person-profile.component';
import { ActivatedRoute } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-dashboard-person-detail',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    PersonProfileComponent,
  ],
  templateUrl: './dashboard-person-detail.component.html',
  styleUrl: './dashboard-person-detail.component.css',
})
export class DashboardPersonDetailComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();
  public personId!: string;

  constructor(private location: Location, private route: ActivatedRoute) {}

  ngOnInit(): void {
    // Suscribirse a los parámetros de la ruta con takeUntil para manejar desuscripción automáticamente
    this.route.paramMap.pipe(takeUntil(this.destroy$)).subscribe((params) => {
      this.personId = params.get('id') || '';
    });
  }

  ngOnDestroy(): void {
    // Completa el Subject para liberar las suscripciones pendientes
    this.destroy$.next();
    this.destroy$.complete();
  }
  goBack() {
    this.location.back();
  }
}
