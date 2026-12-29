import { signal } from '@angular/core';

export interface EventItem {
  id: number; title: string; category: string; date: string;
  place: string; price: number; imageUrl: string; description: string;
}

const ev = (id: number, title: string, category: string, date: string, place: string, price: number, description: string): EventItem =>
  ({ id, title, category, date, place, price, description, imageUrl: `assets/event-${id}.svg` });

export const EVENTS: EventItem[] = [
  ev(1, 'TypeScript Workshop', 'Workshop', '2027-01-15', 'Campus, Lab 2', 0, 'Introduction to TypeScript: types, interfaces and classes.'),
  ev(2, 'AI and Society', 'Talk', '2027-01-22', 'Amphitheatre A', 0, 'A talk on how AI changes study and work.'),
  ev(3, 'Futsal Tournament', 'Sport', '2027-02-05', 'Sports Hall', 10, 'Teams of five, knockout matches.'),
  ev(4, 'Developers Meetup', 'Meetup', '2027-02-12', 'Student Club', 5, 'Meet other developers and share your projects.'),
  ev(5, 'Git in Practice', 'Workshop', '2027-02-20', 'Campus, Lab 1', 8, 'Branches, merges and pull requests.'),
  ev(6, 'Career Talk', 'Talk', '2027-03-03', 'Amphitheatre B', 0, 'Alumni explain how they found their first job.'),
];

// Hors du composant pour que les favoris survivent à la navigation
export const favoriteIds = signal<number[]>([]);
