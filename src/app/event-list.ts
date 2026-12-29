import { Component, computed, signal } from '@angular/core';
import { EventCard } from './event-card';
import { EVENTS, favoriteIds } from './events.data';

@Component({
  selector: 'app-event-list',
  imports: [EventCard],
  templateUrl: './event-list.html',
})
export class EventList {
  events = signal(EVENTS);
  favorites = favoriteIds;
  favoriteCount = computed(() => this.favorites().length);

  // "Music" n'a aucun événement : sert à tester @empty
  categories = ['All', 'Workshop', 'Talk', 'Sport', 'Meetup', 'Music'];
  selected = signal('All');

  filtered = computed(() =>
    this.selected() === 'All'
      ? this.events()
      : this.events().filter(e => e.category === this.selected()));

  toggleFavorite(id: number) {
    this.favorites.update(ids =>
      ids.includes(id) ? ids.filter(i => i !== id) : [...ids, id]);
  }
}
