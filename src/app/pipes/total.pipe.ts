import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'total'
})
export class TotalPipe implements PipeTransform {
  transform(quantite: number, prix: number): string {
    return (quantite * prix) + ' €';
  }
}
