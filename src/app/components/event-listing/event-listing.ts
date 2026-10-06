import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { EventService } from '../../services/event';
import { CampusEvent } from '../../event.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-event-listing',
  imports: [CommonModule],
  templateUrl: './event-listing.html',
  styleUrl: './event-listing.css'
})
export class EventListing implements OnInit {
  events: CampusEvent[] = [];

  constructor(private eventService: EventService, private router: Router) {}

  ngOnInit(): void {
    this.loadEvents();
  }

  loadEvents(): void {
    this.eventService.getAllEvents().subscribe(data => {
      this.events = data.reverse();
    });
  }

  deleteEvent(id: number): void {
    this.eventService.deleteEvent(id).subscribe(() => {
      this.loadEvents();
    });
  }

  editEvent(id: number): void {
    this.router.navigate(['/edit-event', id]);
  }
}