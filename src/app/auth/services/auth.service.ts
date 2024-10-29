import { inject, Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { ApiService } from '../../core/services/api/api.service';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly apiService = inject(ApiService);

  public login(data: {
    email?: string;
    password?: string;
    code?: string;
    method?: 'code' | 'credentials';
  }): Observable<any> {
    return this.apiService.post('auth/login', data).pipe(
      tap((response: any) => {
        // Verifica si el token está presente en la respuesta
        if (response && response.token) {
          // Guarda el token en el almacenamiento local
          sessionStorage.setItem('token', response.token);
        }
      })
    );
  }
}
