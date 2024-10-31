import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-table-empty',
  standalone: true,
  imports: [],
  templateUrl: './table-empty.component.html',
  styleUrl: './table-empty.component.css',
})
export class TableEmptyComponent {
  @Input() type: 'not-found' | 'empty' = 'empty';
}
