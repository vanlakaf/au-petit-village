import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  template: `
    <footer>
      <div class="footer-content">
        <div>
          <h3>Au petit village</h3>
          <p>Un petit bout de Gaule dans votre collection !</p>
        </div>

        <div class="footer-links">
          <h3>Navigation</h3>
          <a routerLink="/">Accueil</a>
          <a routerLink="/about">À propos</a>
          <a routerLink="/contact">Contact</a>
        </div>

        <div>
          <h3>Suivez nos aventures</h3>
          <div class="socials">
            <a href="https://www.facebook.com/"
               target="_blank" rel="noopener noreferrer">Facebook</a>
            <a href="https://www.instagram.com/"
               target="_blank" rel="noopener noreferrer">Instagram</a>
          </div>
        </div>
      </div>

      <div class="copyright">
        © 2026 Au petit village - Tous droits réservés.
      </div>
    </footer>
  `,
  styles: [`
    footer {
      background:#151217;
      color:#fff;
      padding:45px 7% 15px;
    }
    .footer-content {
      display:grid;
      grid-template-columns:repeat(3,1fr);
      gap:30px;
      padding-bottom:30px;
    }
    h3 { color:#FDD90B; }
    .footer-links,.socials {
      display:flex;
      flex-direction:column;
      gap:12px;
    }
    a { color:white; text-decoration:none; }
    a:hover { color:#FDD90B; }
    .copyright {
      text-align:center;
      border-top:1px solid #555;
      padding-top:18px;
      font-size:12px;
    }
    @media(max-width:650px) {
      .footer-content { grid-template-columns:1fr; }
    }
  `]
})
export class FooterComponent {}
