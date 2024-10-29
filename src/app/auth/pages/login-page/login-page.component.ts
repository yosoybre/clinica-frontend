import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatTabsModule } from '@angular/material/tabs';
import { LoginCodeComponent } from '../../components/login-code/login-code.component';
import { LoginCredentialsComponent } from '../../components/login-credentials/login-credentials.component';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatTabsModule, LoginCodeComponent, LoginCredentialsComponent],
  templateUrl: './login-page.component.html',
  styleUrl: './login-page.component.scss'
})
export class LoginPageComponent {

}
