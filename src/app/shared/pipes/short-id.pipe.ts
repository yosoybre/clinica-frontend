import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'shortId',
  standalone: true
})
export class ShortIdPipe implements PipeTransform {

  transform(value: string): string {
    if (!value) return ''; // Manejar caso de valor nulo o vacío
    const lastSixChars = value.slice(-6); // Obtener los últimos 6 caracteres
    return lastSixChars.toUpperCase(); // Convertir a mayúsculas y devolver
  }

}
