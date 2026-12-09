import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { Product } from '../../../core/models/product.model';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [RouterLink, CurrencyPipe],
  template: `
    <article class="card">
      <a [routerLink]="['/product', product().slug]" class="image">
        <img [src]="product().image"
             [alt]="product().name" loading="lazy">
      </a>

      <div class="content">
        <span class="category">{{product().category}}</span>
        <h3>{{product().name}}</h3>
        <p>{{product().description}}</p>

        <div class="bottom">
          <strong>{{product().price | currency:'EUR'}}</strong>
          <a class="details"
             [routerLink]="['/product', product().slug]">
            Découvrir →
          </a>
        </div>
      </div>
    </article>
  `,
  styles: [`
    .card {
      background:white;
      border-radius:12px;
      overflow:hidden;
      box-shadow:0 4px 15px #15121712;
      transition:transform .2s,box-shadow .2s;
    }
    .card:hover {
      transform:translateY(-5px);
      box-shadow:0 10px 25px #15121725;
    }
    .image {
      display:block;
      background:#F9D0A3;
    }
    img {
      width:100%;
      height:230px;
      object-fit:contain;
    }
    .content { padding:20px; }
    .category {
      color:#DA001E;
      font-size:12px;
      font-weight:bold;
    }
    h3 { margin:8px 0; font-size:21px; }
    p {
      font-size:13px;
      line-height:1.7;
      color:#666;
      min-height:65px;
    }
    .bottom {
      display:flex;
      justify-content:space-between;
      align-items:center;
      gap:8px;
      margin-top:15px;
    }
    strong { font-size:18px; }
    .details {
      background:#DA001E;
      color:white;
      padding:10px 14px;
      border-radius:5px;
      text-decoration:none;
      font-size:12px;
    }
  `]
})
export class ProductCardComponent {
  readonly product = input.required<Product>();
}
