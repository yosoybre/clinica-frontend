import { HttpRequest, HttpHandler, HttpEvent, HttpHandlerFn } from '@angular/common/http';
import { Observable } from 'rxjs';

/*export function authInterceptor() {
  return (
    request: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> => {
    // Obtener el token del AuthService
    const token = sessionStorage.getItem('token'); // O localStorage.getItem('token');

    // Si el token está presente, clona la solicitud y añade el token en el header
    if (token) {
      request = request.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`, // O el esquema de autorización que estés usando
        },
      });
    }

    // Pasa la solicitud al siguiente manejador
    return next.handle(request);
  };
}*/

export function authInterceptor(
  req: HttpRequest<unknown>,
  next: HttpHandlerFn
): Observable<HttpEvent<unknown>> {
  // ...interceptor login
  const token = sessionStorage.getItem('token'); // O localStorage.getItem('token');

    // Si el token está presente, clona la solicitud y añade el token en el header
    if (token) {
      req = req.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`, // O el esquema de autorización que estés usando
        },
      });
    }

    // Pasa la solicitud al siguiente manejador
    return next(req);
}
