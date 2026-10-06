import { Routes } from '@angular/router';
import { EventListing } from './components/event-listing/event-listing';
import { AddEvent } from './components/add-event/add-event';
import { EditEvent } from './components/edit-event/edit-event';

export const routes: Routes = [
  { path: '', component: EventListing },
  { path: 'add-event', component: AddEvent },
  { path: 'edit-event/:id', component: EditEvent }
];