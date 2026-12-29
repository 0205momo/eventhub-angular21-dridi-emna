import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  template: `
    <header>
      <strong>EventHub</strong>
      <nav>
        <a routerLink="/events" routerLinkActive="active">Events</a>
        <a routerLink="/about" routerLinkActive="active">About</a>
      </nav>
    </header>`,
  styles: `
    header { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 1rem; padding: 1rem 5%; background: #173b57; color: #fff; }
    strong { font-size: 1.4rem; }
    a { color: #fff; margin-left: 1rem; text-decoration: none; padding-bottom: 4px; }
    a.active { border-bottom: 3px solid #ffc43d; }`,
})
export class Header {}
