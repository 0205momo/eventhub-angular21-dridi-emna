import { Routes } from '@angular/router';
import { EventList } from './event-list';
import { EventDetails } from './event-details';
import { NotFound } from './not-found';

export const routes: Routes = [
  { path: '', redirectTo: 'events', pathMatch: 'full' },
  { path: 'events', component: EventList },
  { path: 'events/:id', component: EventDetails },
  { path: 'about', loadComponent: () => import('./about').then(m => m.About) },
  { path: '**', component: NotFound },
];
