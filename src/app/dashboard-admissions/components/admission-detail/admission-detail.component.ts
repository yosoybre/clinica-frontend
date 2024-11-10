import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-admission-detail',
  standalone: true,
  imports: [],
  templateUrl: './admission-detail.component.html',
  styleUrl: './admission-detail.component.css'
})
export class AdmissionDetailComponent {
  @Input() admissionId: string = '';

}
