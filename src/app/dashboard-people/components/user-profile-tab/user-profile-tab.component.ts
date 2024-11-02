import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-user-profile-tab',
  standalone: true,
  imports: [],
  templateUrl: './user-profile-tab.component.html',
  styleUrl: './user-profile-tab.component.css',
})
export class UserProfileTabComponent implements OnChanges {
  @Input() personId!: string;

  ngOnChanges(changes: SimpleChanges): void {
    
  }
}
