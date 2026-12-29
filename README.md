# EventHub: Event Catalog
Standalone Angular 21 application to browse events, filter them and manage favorites.

## Versions
Angular 21, Node.js 26.4.0, Angular CLI 21

## Run
    npm install
    ng serve
Open http://localhost:4200

## Components
- **Header**: application title and navigation menu.
- **EventList**: displays the events, the category filter and the favorites counter.
- **EventCard**: shows one event and notifies its parent when the favorite button is clicked.
- **EventDetails**: shows the event matching the id in the URL, or an error message.
- **About** (lazy loaded): presents the association.
- **NotFound**: shown for unknown URLs.

## Features
Event list, category filter, empty state, favorites with counter, details page, routing, lazy loading, responsive layout.

## Screenshots

![Liste](screenshots/liste.png)
![Details](screenshots/details.png)
![About](screenshots/about.png)
![Liste vide](screenshots/vide.png)
