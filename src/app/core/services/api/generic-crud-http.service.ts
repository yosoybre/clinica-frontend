import { inject, Injectable, signal } from '@angular/core';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { ApiService } from './api.service';
import { HttpParams } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class GenericCrudHttpService<T> {
  protected readonly apiService = inject(ApiService);
  private path: string = '';
  private isLoadingSignal = signal<boolean>(false);
  private totalItemsSignal = signal<number>(0);

  constructor() {}

  public setPath(path: string) {
    this.path = path;
  }

  get isLoading(): boolean {
    return this.isLoadingSignal();
  }

  set isLoading(value: boolean) {
    this.isLoadingSignal.set(value);
  }

  get totalItems(): number {
    return this.totalItemsSignal();
  }

  private set totalItems(value: number) {
    this.totalItemsSignal.set(value);
  }

  // Obtener todos los registros
  public getAll(
    params: { [key: string]: any } = {},
    searchTerm?: string
  ): Observable<{ data: T[] }> {
    this.isLoading = true;

    // Construir los parámetros opcionales
    let httpParams = new HttpParams();

    // Añadir cada parámetro al HttpParams
    for (const key in params) {
      if (params.hasOwnProperty(key) && params[key] !== undefined) {
        // Convierte el valor a una cadena antes de añadirlo
        if (typeof params[key] !== 'object') {
          httpParams = httpParams.append(key, params[key]);
        } else {
          const filter = JSON.stringify(params[key]);
          httpParams = httpParams.append(key, filter);
        }
      }
    }

    return this.apiService
      .get<{ data: T[]; total_items: number }>(`${this.path}?search=${searchTerm}`, {
        params: httpParams,
      })
      .pipe(
        tap({
          // Cuando la solicitud se completa, establecer loading a false
          next: (response) => {
            this.totalItems = response.total_items;
            this.isLoading = false; // Éxito
          },
          error: () => {
            this.isLoading = false; // Manejar error y establecer loading a false
          },
        })
      );
  }

  // Obtener un registro por ID
  public getById(id: string): Observable<T> {
    this.isLoading = true;

    return this.apiService.get<T>(`${this.path}/${id}`).pipe(
      tap({
        // Cuando la solicitud se completa, establecer loading a false
        next: () => {
          this.isLoading = false; // Éxito
        },
        error: () => {
          this.isLoading = false; // Manejar error y establecer loading a false
        },
      })
    );
  }

  // Crear un nuevo registro
  public create(item: T): Observable<T> {
    this.isLoading = true;

    return this.apiService.post<T>(this.path, item).pipe(
      tap({
        // Cuando la solicitud se completa, establecer loading a false
        next: () => {
          this.isLoading = false; // Éxito
        },
        error: () => {
          this.isLoading = false; // Manejar error y establecer loading a false
        },
      })
    );
  }

  // Actualizar un registro
  public update(id: string, item: T): Observable<T> {
    this.isLoading = true;

    return this.apiService.put<T>(`${this.path}/${id}`, item).pipe(
      tap({
        // Cuando la solicitud se completa, establecer loading a false
        next: () => {
          this.isLoading = false; // Éxito
        },
        error: () => {
          this.isLoading = false; // Manejar error y establecer loading a false
        },
      })
    );
  }

  // Eliminar un registro
  public delete(id: string): Observable<void> {
    this.isLoading = true;

    return this.apiService.delete<void>(`${this.path}/${id}`).pipe(
      tap({
        // Cuando la solicitud se completa, establecer loading a false
        next: () => {
          this.isLoading = false; // Éxito
        },
        error: () => {
          this.isLoading = false; // Manejar error y establecer loading a false
        },
      })
    );
  }
}
