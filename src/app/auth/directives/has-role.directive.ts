// has-role.directive.ts
import { Directive, Input, TemplateRef, ViewContainerRef, inject } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { Role } from '../../core/enums/role.enum';

@Directive({
  selector: '[appHasRole]'
})
export class HasRoleDirective {
  private roles: string[] = [];

  private authService = inject(AuthService);
  private viewContainer = inject(ViewContainerRef);
  private templateRef = inject(TemplateRef<any>);

  @Input()
  set appHasRole(roles: string[]) {
    this.roles = roles;
    this.updateView();
  }

  private updateView() {
    const hasAccess = this.authService.validateSessionRole(this.roles as Role[]);
    if (hasAccess) {
      this.viewContainer.createEmbeddedView(this.templateRef);
    } else {
      this.viewContainer.clear();
    }
  }
}
