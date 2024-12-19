import { CommonModule, TitleCasePipe } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';

interface StatusData {
  label: string;
  badgeClass: string;
}

@Component({
  selector: 'app-general-status',
  standalone: true,
  imports: [CommonModule, TitleCasePipe],
  providers: [TitleCasePipe],
  templateUrl: './general-status.component.html',
  styleUrl: './general-status.component.css',
})
export class GeneralStatusComponent implements OnInit {
  @Input() status?: string;
  public currentData!: StatusData;

  constructor(private readonly titleCasePipe: TitleCasePipe) {}

  ngOnInit(): void {
    const catalog: Record<string, StatusData> = {
      'available': {
        label: 'Disponible',
        badgeClass: 'bg-success'
      },
      'occupied': {
        label: 'Ocupado',
        badgeClass: 'bg-warning'
      },
      'finished': {
        label: 'Finalizado',
        badgeClass: 'bg-secondary'
      },
      'active': {
        label: 'Activo',
        badgeClass: 'bg-success'
      },
      'created': {
        label: 'Creada',
        badgeClass: 'bg-primary'
      },
      'pending': {
        label: 'Pendiente',
        badgeClass: 'bg-warning'
      },
      'completed': {
        label: 'Completada',
        badgeClass: 'bg-success'
      },
      'canceled': {
        label: 'Cancelada',
        badgeClass: 'bg-danger'
      },
      'cash': {
        label: 'Efectivo',
        badgeClass: 'bg-success'
      },
      'debit_card': {
        label: 'Tarjeta de débito',
        badgeClass: 'bg-warning'
      },
      'credit_card': {
        label: 'Tarjeta de crédito',
        badgeClass: 'bg-secondary'
      },
      'transfer': {
        label: 'Transferencia',
        badgeClass: 'bg-info'
      },
      'paid': {
        label: 'Pagado',
        badgeClass: 'bg-success'
      },
      'unpaid': {
        label: 'Sin pagar',
        badgeClass: 'bg-secondary'
      },
    }

    let data = catalog[this.status || ''];

    if(!data) {
      data = {
        label: `${this.titleCasePipe.transform(this.status)}`,
        badgeClass : 'badge-primary'
      }
    }

    this.currentData = data;
  }
}
