import { Pipe, PipeTransform } from '@angular/core';
import { Product } from '../../core/models/product.model';

@Pipe({
  name: 'sort',
  standalone: true
})
export class SortPipe implements PipeTransform {
  transform(
    products: Product[],
    order: 'asc' | 'desc'
  ): Product[] {
    return [...products].sort((a, b) =>
      order === 'asc'
        ? a.price - b.price
        : b.price - a.price
    );
  }
}
