import { Injectable, inject, signal, computed } from '@angular/core';
import { ProductService } from '../services/product.service';
import { Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductStore {
  private readonly service = inject(ProductService);

  readonly products = signal<Product[]>([]);
  readonly loading = signal(false);
  readonly error = signal<string | null>(null);
  readonly search = signal('');
  readonly sortOrder = signal<'asc' | 'desc'>('asc');

  readonly filteredProducts = computed(() => {
    const term = this.search().trim().toLowerCase();

    return this.products()
      .filter(p => p.name.toLowerCase().includes(term))
      .sort((a, b) =>
        this.sortOrder() === 'asc'
          ? a.price - b.price
          : b.price - a.price
      );
  });

  loadProducts(): void {
    if (this.loading() || this.products().length) return;

    this.loading.set(true);
    this.error.set(null);

    this.service.getProducts().subscribe({
      next: products => {
        this.products.set(products);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Impossible de charger les figurines.');
        this.loading.set(false);
      }
    });
  }
}
