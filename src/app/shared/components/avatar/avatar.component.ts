import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-avatar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './avatar.component.html',
  styleUrl: './avatar.component.css'
})
export class AvatarComponent {
  @Input() name?: string[];  // Array con dos palabras
  @Input() image?: string;    // URL de la imagen
  @Input() size = 40;
  
  get initials(): string {
    if (this.name?.length === 2) {
      const [firstName, lastName] = this.name;
      return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
    }
    return '??';
  }
}
