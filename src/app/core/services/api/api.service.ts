import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  private baseUrl: string = `${environment.baseUrl}/api/v1`; // Cambia esto a tu base URL

  constructor(private http: HttpClient) {}

  private createHeaders(): HttpHeaders {
    return new HttpHeaders({
      'Content-Type': 'application/json',
      // Aquí puedes agregar más cabeceras si es necesario
    });
  }

  get<T>(endpoint: string, options?: { params?: HttpParams, responseType?: string }): Observable<T> {
    const httpOptions: any = {
      headers: this.createHeaders(),
      params: options?.params,  // Incluye `params` en la solicitud si están definidos
    };
  
    // Solo agrega responseType si se pasa en las opciones
    if (options?.responseType) {
      httpOptions.responseType = options.responseType;
    }
  
    // @ts-ignore
    return this.http.get<T>(`${this.baseUrl}/${endpoint}`, httpOptions);
  }

  post<T>(endpoint: string, body: any): Observable<T> {
    return this.http.post<T>(`${this.baseUrl}/${endpoint}`, body, {
      headers: this.createHeaders(),
    });
  }

  put<T>(endpoint: string, body: any): Observable<T> {
    return this.http.put<T>(`${this.baseUrl}/${endpoint}`, body, {
      headers: this.createHeaders(),
    });
  }

  delete<T>(endpoint: string): Observable<T> {
    return this.http.delete<T>(`${this.baseUrl}/${endpoint}`, {
      headers: this.createHeaders(),
    });
  }
}
