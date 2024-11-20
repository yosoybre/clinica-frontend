import { inject, Injectable } from '@angular/core';
import { Observable, tap, switchMap, catchError, of } from 'rxjs';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ApiService } from '../../core/services/api/api.service';
import { Profile } from '../../shared/models/profile.model';
import { User } from '../../shared/models/user.model';
import { GenericCrudHttpService } from '../../core/services/api/generic-crud-http.service';
import { Role } from '../../core/enums/role.enum';

@Injectable({
  providedIn: 'root',
})
export class AuthService extends GenericCrudHttpService<User> {
  private readonly router = inject(Router);
  private readonly snackBar = inject(MatSnackBar);

  private tokenStorageKey = 'token';
  private profileStorageKey = 'profile';

  constructor() {
    super();
    this.setPath('auth');
  }

  // Getter y setter para el token en sessionStorage
  public get token(): string | null {
    return sessionStorage.getItem(this.tokenStorageKey);
  }

  private set token(value: string | null) {
    if (value) {
      sessionStorage.setItem(this.tokenStorageKey, value);
    } else {
      sessionStorage.removeItem(this.tokenStorageKey);
    }
  }

  // Getter y setter para el perfil de usuario en sessionStorage
  public get userProfile(): Profile | null {
    const profile = sessionStorage.getItem(this.profileStorageKey);
    return profile ? JSON.parse(profile) : null;
  }

  private set userProfile(value: any | null) {
    if (value) {
      sessionStorage.setItem(this.profileStorageKey, JSON.stringify(value));
    } else {
      sessionStorage.removeItem(this.profileStorageKey);
    }
  }

  public validateSessionRole(allowedRoles: Role[]): boolean {
    // @ts-ignore
    const { person: { roles }, } = this.userProfile;
    for (const role of roles) {
      if (allowedRoles.includes(role)) {
        return true;
      }
    }
    return false;
  }

  public login(data: {
    email?: string;
    password?: string;
    code?: string;
    method?: 'code' | 'credentials';
  }): Observable<any> {
    return this.apiService.post('auth/login', data).pipe(
      tap((response) => this.handleToken(response)),
      switchMap(() => this.fetchUserProfile()),
    );
  }

  public getCode(): Observable<{ code: string }> {
    return this.apiService.get('user/code');
  }

  public validateCode(code: string): Observable<{ valid: boolean }> {
    return this.apiService.post<{ valid: boolean }>('user/code/validate', {
      code,
    });
  }

  public assignRole(personId: string, role: Role): Observable<any> {
    return this.apiService.post(`auth/${personId}/role`, { role });
  }

  public unassignRole(personId: string, role: Role): Observable<any> {
    return this.apiService.put(`auth/${personId}/role`, { role });
  }

  public updateLoginMethods(userId: string, data: any): Observable<any> {
    return this.apiService.put(`auth/${userId}/login-methods`, data);
  }

  public updatePassword(userId: string, data: any): Observable<any> {
    return this.apiService.put(`auth/${userId}/password`, data);
  }

  public updateCode(userId: string, data: any): Observable<any> {
    return this.apiService.put(`auth/${userId}/code`, data);
  }

  public changeActivation(userId: string): Observable<any> {
    return this.apiService.put(`auth/${userId}/change-activation`, null);
  }

  private handleToken(response: any): void {
    if (response && response.token) {
      this.token = response.token;
    }
  }

  private fetchUserProfile(): Observable<any> {
    return this.apiService.get('auth/profile').pipe(
      tap((profile) => (this.userProfile = profile)),
      tap(() => this.redirectToDashboard()),
      catchError((error) => this.handleProfileError(error)),
    );
  }

  private redirectToDashboard(): void {
    this.router.navigate(['/dashboard']);
  }

  private handleProfileError(error: any): Observable<any> {
    this.token = null;
    this.snackBar.open('No fue posible iniciar sesión', 'Cerrar', {
      duration: 3000,
      horizontalPosition: 'right',
      verticalPosition: 'top',
    });
    return of(error);
  }

  public logout() {
    this.token = null;
    this.router.navigate(['/login']);
  }
}
