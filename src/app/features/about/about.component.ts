import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  template: `
    <main class="about">
      <span>NOTRE HISTOIRE</span>
      <h1>Une passion venue de Gaule !</h1>

      <div class="content">
        <p>
          Au petit village est né d'une passion commune pour les
          aventures d'Astérix et Obélix. Ces histoires pleines
          d'humour, de courage et d'amitié ont accompagné
          plusieurs générations.
        </p>

        <p>
          Nous avons souhaité prolonger cette aventure en créant
          des figurines artisanales inspirées de cet univers.
        </p>

        <p>
          Chaque création est réalisée avec attention et passion.
          Notre ambition : proposer aux collectionneurs des objets
          décoratifs qui leur rappellent leurs souvenirs préférés.
        </p>

        <h2>Notre philosophie</h2>
        <p>
          Authenticité, passion, créativité et amour du travail
          bien fait. Voilà les valeurs qui animent notre petit village !
        </p>
      </div>
    </main>
  `,
  styles: [`
    .about {
      max-width:900px;
      margin:auto;
      padding:70px 8%;
      min-height:550px;
    }
    span { color:#DA001E; font-weight:bold; }
    h1 { font-size:clamp(30px,5vw,45px); }
    h2 { color:#DA001E; margin-top:40px; }
    .content p { line-height:2; color:#555; }
  `]
})
export class AboutComponent {}
