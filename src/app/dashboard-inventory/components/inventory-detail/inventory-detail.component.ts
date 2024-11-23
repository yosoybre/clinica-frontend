import { Component, inject, Input, OnInit } from '@angular/core';
import { Inventory } from '../../../shared/models/inventory.model';
import { InventoryHttpService } from '../../services/inventory-http.service';
import { SnackbarService } from '../../../shared/services/snackbar.service';
import { lastValueFrom } from 'rxjs';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ShortIdPipe } from '../../../shared/pipes/short-id.pipe';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-inventory-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, MatProgressSpinnerModule, ShortIdPipe, MatButtonModule],
  templateUrl: './inventory-detail.component.html',
  styleUrl: './inventory-detail.component.css',
})
export class InventoryDetailComponent implements OnInit {
  @Input() inventoryMovementId!: string;
  @Input() dialogRef!: MatDialogRef<any>;  

  private readonly inventoryService = inject(InventoryHttpService);
  private readonly snackbarService = inject(SnackbarService);
  public movement!: Inventory;
  public isLoading = false;

  ngOnInit(): void {
    this.getDetails();
  }

  private async getDetails(): Promise<void> {
    this.isLoading = true;
    try {
      const res = await lastValueFrom(
        this.inventoryService.getById(this.inventoryMovementId),
      );
      this.movement = res;
    } catch (e: any) {
      const message = e?.error?.message || 'No fue posible obtener el detalle';
      this.snackbarService.openSnackBar(message, 'OK', 'error');
    }
    this.isLoading = false;
  }

  closeDialog() {
    this.dialogRef.close();  // Cierra la modal
  }
}
