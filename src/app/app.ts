import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './navbar/navbar.component';
import { FooterComponent } from './footer/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, FooterComponent],
  template: `
    <app-navbar></app-navbar>
    <main class="main">
      <router-outlet></router-outlet>
    </main>
    <app-footer></app-footer>
  `,
  styles: [
    `
    :host {
      display: flex;
      flex-direction: column;
      flex: 1;
    }

    .main {
      flex: 1;
    }
    `,
  ],
  styleUrls: ['./app.css'],
})
export class App {
  protected readonly title = signal('webnijul');
}
