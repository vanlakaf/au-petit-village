import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule],
  template: `
    <main class="contact">
      <div class="heading">
        <span>UNE QUESTION ?</span>
        <h1>Contactez notre village</h1>
        <p>Nous serons ravis de discuter avec vous !</p>
      </div>

      <form (ngSubmit)="submit()" #contactForm="ngForm">
        <label for="name">Nom</label>
        <input id="name" name="name"
          [(ngModel)]="name" required
          placeholder="Votre nom">

        <label for="email">Adresse e-mail</label>
        <input id="email" name="email" type="email"
          [(ngModel)]="email" required email
          placeholder="votre@email.fr">

        <label for="subject">Sujet</label>
        <input id="subject" name="subject"
          [(ngModel)]="subject" required
          placeholder="Objet du message">

        <label for="message">Votre message</label>
        <textarea id="message" name="message"
          [(ngModel)]="message" required rows="6"
          placeholder="Écrivez votre message..."></textarea>

        <button type="submit" [disabled]="!contactForm.valid">
          Préparer mon message
        </button>
      </form>

      @if (mailto()) {
        <p class="success">
          Votre message est prêt.
          <a [href]="mailto()">Ouvrir votre messagerie</a>
        </p>
      }
    </main>
  `,
  styles: [`
    .contact { max-width:700px; margin:auto; padding:65px 8%; min-height:550px; }
    .heading { text-align:center; margin-bottom:35px; }
    .heading span { color:#DA001E; font-weight:bold; }
    form { display:flex; flex-direction:column; gap:10px; }
    label { font-weight:bold; margin-top:10px; }
    input,textarea {
      padding:13px;
      border:1px solid #ddd;
      border-radius:5px;
      font:inherit;
    }
    button {
      background:#DA001E;
      color:white;
      border:0;
      border-radius:5px;
      padding:15px;
      margin-top:15px;
      cursor:pointer;
      font:inherit;
    }
    button:disabled { opacity:.5; cursor:not-allowed; }
    .success { padding:15px; background:#F9D0A3; }
    .success a { color:#DA001E; font-weight:bold; }
  `]
})
export class ContactComponent {
  name = '';
  email = '';
  subject = '';
  message = '';

  readonly mailto = signal('');

  submit(): void {
    const body = encodeURIComponent(
      `Nom : ${this.name}\nEmail : ${this.email}\n\n${this.message}`
    );

    this.mailto.set(
      `mailto:contact@aupetitvillage.fr?subject=${
        encodeURIComponent(this.subject)
      }&body=${body}`
    );
  }
}
