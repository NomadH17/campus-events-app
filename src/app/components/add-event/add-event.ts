import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { EventService } from '../../services/event';
import { CampusEvent } from '../../event.model';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-event',
  imports: [FormsModule],
  templateUrl: './add-event.html',
  styleUrl: './add-event.css'
})
export class AddEvent {
  newEvent: CampusEvent = {
    eventId: 0,
    eventTitle: '',
    location: '',
    ticketPrice: ''
  };

  constructor(private eventService: EventService, private router: Router) {}

  submitEvent(): void {
    this.eventService.addEvent(this.newEvent).subscribe(() => {
      this.router.navigate(['/']);
    });
  }

  cancel(): void {
    this.router.navigate(['/']);
  }

  isFormValid(): boolean {
    return this.newEvent.eventTitle.trim() !== '' &&
           this.newEvent.location.trim() !== '' &&
           this.newEvent.ticketPrice.trim() !== '';
  }
}