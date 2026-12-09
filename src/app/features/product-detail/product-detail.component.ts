import { Component, inject, signal, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { ProductService } from '../../core/services/product.service';
import { Product } from '../../core/models/product.model';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [RouterLink, CurrencyPipe],
  template: `
    <div class="container">
      <a routerLink="/" class="back">← Retour au catalogue</a>

      @if (loading()) {
        <p>Chargement...</p>
      } @else if (product(); as item) {
        <article class="detail">
          <div class="photo">
            <img [src]="item.image" [alt]="item.name">
          </div>

          <div class="info">
            <span>{{item.category}}</span>
            <h1>{{item.name}}</h1>
            <p>{{item.description}}</p>
            <p><strong>Dimensions :</strong> {{item.dimensions}}</p>
            <p><strong>Fabrication :</strong>
              {{item.handmade ? 'Artisanale' : 'Standard'}}
            </p>
            <div class="price">{{item.price | currency:'EUR'}}</div>
            <a routerLink="/contact" class="button">Nous contacter</a>
          </div>
        </article>
      } @else {
        <h2>Figurine introuvable</h2>
        <a routerLink="/">Retour à l'accueil</a>
      }
    </div>
  `,
  styles: [`
    .container { padding:55px 8%; min-height:450px; }
    .back { color:#DA001E; text-decoration:none; }
    .detail {
      display:grid;
      grid-template-columns:1fr 1fr;
      gap:55px;
      margin-top:35px;
      align-items:center;
    }
    .photo { background:#F9D0A3; border-radius:12px; }
    img { width:100%; height:420px; object-fit:contain; }
    .info span { color:#DA001E; font-weight:bold; }
    h1 { font-size:42px; }
    .info p { line-height:1.9; color:#555; }
    .price { font-size:30px; font-weight:bold; margin:25px 0; }
    .button {
      display:inline-block;
      padding:14px 25px;
      background:#DA001E;
      color:white;
      text-decoration:none;
      border-radius:5px;
    }
    @media(max-width:700px) {
      .detail { grid-template-columns:1fr; gap:25px; }
      img { height:280px; }
    }
  `]
})
export class ProductDetailComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly service = inject(ProductService);

  readonly product = signal<Product | undefined>(undefined);
  readonly loading = signal(true);

  ngOnInit(): void {
    const slug = this.route.snapshot.paramMap.get('slug') ?? '';

    this.service.getProductBySlug(slug).subscribe({
      next: product => {
        this.product.set(product);
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }
}
