import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <header class="header">
      <a routerLink="/" class="logo" aria-label="Accueil">
        <img src="/assets/images/logo.svg" alt="Au petit village">
      </a>

      <button class="menu-toggle"
        (click)="menuOpen.update(v => !v)"
        [attr.aria-expanded]="menuOpen()"
        aria-label="Afficher le menu">
        ☰
      </button>

      <nav [class.open]="menuOpen()">
        <a routerLink="/" routerLinkActive="active"
           [routerLinkActiveOptions]="{exact:true}"
           (click)="menuOpen.set(false)">Accueil</a>
        <a routerLink="/about" routerLinkActive="active"
           (click)="menuOpen.set(false)">À propos</a>
        <a routerLink="/contact" routerLinkActive="active"
           (click)="menuOpen.set(false)">Contact</a>
      </nav>
    </header>
  `,
  styles: [`
    .header {
      min-height:85px;
      padding:15px 7%;
      background:#F9D0A3;
      display:flex;
      justify-content:space-between;
      align-items:center;
      position:relative;
      z-index:10;
    }
    .logo img {
      width:153px;
      height:15px;
      object-fit:contain;
    }
    nav { display:flex; gap:35px; }
    nav a {
      color:#151217;
      text-decoration:none;
      font-weight:700;
    }
    nav a:hover, nav a.active { color:#DA001E; }
    .menu-toggle {
      display:none;
      background:none;
      border:0;
      font-size:28px;
      cursor:pointer;
    }
    @media(max-width:650px) {
      .menu-toggle { display:block; }
      nav {
        display:none;
        position:absolute;
        top:85px;
        left:0;
        right:0;
        padding:25px;
        background:#F9D0A3;
        flex-direction:column;
        gap:22px;
      }
      nav.open { display:flex; }
    }
  `]
})
export class HeaderComponent {
  readonly menuOpen = signal(false);
}
