import { Component, computed, input } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { EVENTS } from './events.data';

@Component({
  selector: 'app-event-details',
  imports: [CurrencyPipe, DatePipe, RouterLink],
  template: `
    @if (event(); as e) {
      <article class="card details">
        <img [src]="e.imageUrl" [alt]="e.title">
        <div class="body">
          <h1>{{ e.title }}</h1>
          <p>{{ e.category }}, {{ e.date | date:'fullDate' }}, {{ e.place }}</p>
          <p>{{ e.price === 0 ? 'Free' : (e.price | currency:'TND':'symbol':'1.0-3') }}</p>
          <p>{{ e.description }}</p>
        </div>
      </article>
    } @else {
      <h1>Event not found</h1>
      <p>No event has the id “{{ id() }}”.</p>
    }
    <a routerLink="/events">Back to events</a>`,
})
export class EventDetails {
  id = input.required<string>(); // vient de la route /events/:id
  event = computed(() => EVENTS.find(e => e.id === Number(this.id())));
}
