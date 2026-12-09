import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ProductStore } from '../../core/store/product.store';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';
import { SearchPipe } from '../../shared/pipes/search.pipe';
import { SortPipe } from '../../shared/pipes/sort.pipe';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [FormsModule, ProductCardComponent, SearchPipe, SortPipe],
  template: `
    <section class="hero">
      <div class="hero-content">
        <span>BIENVENUE CHEZ NOUS</span>
        <h1>Par Toutatis !<br>Entrez dans notre village.</h1>
        <p>Des figurines artisanales inspirées de nos héros gaulois préférés.</p>
        <a href="#catalogue" class="cta">Découvrir la collection</a>
      </div>
    </section>

    <section class="intro">
      <h2>Bienvenue au petit village !</h2>
      <p>
        Passionnés par l'univers des irréductibles Gaulois,
        nous créons des figurines faites main pour faire revivre
        les aventures qui ont bercé notre enfance.
      </p>
    </section>

    <section id="catalogue" class="catalogue">
      <div class="section-title">
        <span>NOTRE COLLECTION</span>
        <h2>Nos figurines</h2>
        <p>Retrouvez vos personnages préférés.</p>
      </div>

      <div class="filters">
        <input type="search"
          placeholder="Rechercher une figurine..."
          [ngModel]="store.search()"
          (ngModelChange)="store.search.set($event)"
          aria-label="Rechercher par nom">

        <select
          [ngModel]="store.sortOrder()"
          (ngModelChange)="store.sortOrder.set($event)"
          aria-label="Trier par prix">
          <option value="asc">Prix croissant</option>
          <option value="desc">Prix décroissant</option>
        </select>
      </div>

      @if (store.loading()) {
        <p class="status">Chargement des figurines...</p>
      } @else if (store.error()) {
        <p class="status">{{store.error()}}</p>
      } @else {
        <div class="products">
          @for (
            product of (
              store.products()
              | search:store.search()
              | sort:store.sortOrder()
            );
            track product.id
          ) {
            <app-product-card [product]="product"/>
          } @empty {
            <p class="status">Aucune figurine trouvée.</p>
          }
        </div>
      }
    </section>
  `,
  styles: [`
    .hero {
      min-height:460px;
      background:
        linear-gradient(90deg,#151217dd,#15121755),
        url('/assets/images/products/asterix.svg') center/cover;
      display:flex;
      align-items:center;
      padding:50px 9%;
      color:white;
    }
    .hero-content { max-width:650px; }
    .hero span,.section-title span {
      color:#DA001E;
      font-weight:bold;
    }
    .hero h1 {
      font-size:clamp(35px,5vw,58px);
      margin:18px 0;
    }
    .hero p { line-height:1.8; margin-bottom:30px; }
    .cta {
      display:inline-block;
      background:#FDD90B;
      color:#151217;
      padding:15px 25px;
      border-radius:5px;
      text-decoration:none;
      font-weight:bold;
    }
    .intro { text-align:center; padding:65px 15%; }
    .intro p { line-height:1.9; color:#555; }
    .catalogue { padding:55px 7%; background:#fffaf4; }
    .section-title { text-align:center; margin-bottom:35px; }
    .section-title h2 { font-size:36px; margin:12px 0; }
    .filters {
      display:flex;
      justify-content:space-between;
      gap:15px;
      margin-bottom:30px;
    }
    input,select {
      padding:14px;
      border:1px solid #ddd;
      border-radius:6px;
      background:white;
      font:inherit;
    }
    input { flex:1; }
    .products {
      display:grid;
      grid-template-columns:repeat(auto-fit,minmax(240px,1fr));
      gap:25px;
    }
    .status { text-align:center; padding:40px; }
    @media(max-width:600px) {
      .filters { flex-direction:column; }
      .intro { padding:45px 8%; }
    }
  `]
})
export class HomeComponent implements OnInit {
  readonly store = inject(ProductStore);

  ngOnInit(): void {
    this.store.loadProducts();
  }
}
