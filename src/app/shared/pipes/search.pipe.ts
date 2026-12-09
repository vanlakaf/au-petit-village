import { Pipe, PipeTransform } from '@angular/core';
import { Product } from '../../core/models/product.model';

@Pipe({
  name: 'search',
  standalone: true
})
export class SearchPipe implements PipeTransform {
  transform(products: Product[], term: string): Product[] {
    if (!term?.trim()) return products;

    const value = term.toLowerCase().trim();

    return products.filter(p =>
      p.name.toLowerCase().includes(value)
    );
  }
}
