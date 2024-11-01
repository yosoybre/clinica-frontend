import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { LOGIN_METHODS } from '../../constants/login-methods.constant';
import { CommonModule } from '@angular/common';
import { MatChipsModule } from '@angular/material/chips';
import { LoginMethodType } from '../../models/user.model';
import { LoginMethod } from '../../models/login-method.model';
import { MatTooltipModule } from '@angular/material/tooltip';

@Component({
  selector: 'app-login-methods',
  standalone: true,
  imports: [CommonModule, 
    MatChipsModule,
    MatTooltipModule
  ],
  templateUrl: './login-methods.component.html',
  styleUrl: './login-methods.component.css'
})
export class LoginMethodsComponent implements OnChanges {
  @Input() loginMethodTypes: LoginMethodType[] = []
  private loginMethodsCatalog: LoginMethod[] = LOGIN_METHODS;

  public loginMethodsView: LoginMethod[] = [];


  ngOnChanges({loginMethodTypes}: SimpleChanges): void {
    if(loginMethodTypes) {
      this.loginMethodsView = []
      for(const lmType of this.loginMethodTypes) {
        const fullLM = this.loginMethodsCatalog.find(lm => lm.value === lmType);
        if(fullLM) {
          this.loginMethodsView.push(fullLM);
        }
      }
    }
    
  }
}
