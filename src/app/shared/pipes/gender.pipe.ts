import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'gender',
  standalone: true
})
export class GenderPipe implements PipeTransform {

  transform(value?: 'male' | 'female'): string {
    if (value === 'male') {
      return 'Masculino';
    } else if (value === 'female') {
      return 'Femenino';
    } else {
      return 'No indicado';
    }
  }

}
