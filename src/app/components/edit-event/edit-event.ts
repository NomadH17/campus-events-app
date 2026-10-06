import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { EventService } from '../../services/event';
import { CampusEvent } from '../../event.model';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-edit-event',
  imports: [FormsModule],
  templateUrl: './edit-event.html',
  styleUrl: './edit-event.css'
})
export class EditEvent implements OnInit {
  event: CampusEvent = {
    eventId: 0,
    eventTitle: '',
    location: '',
    ticketPrice: ''
  };

  constructor(
    private eventService: EventService,
    private router: Router,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.eventService.getEventById(id).subscribe(data => {
      this.event = { ...data };
      this.cdr.detectChanges();
    });
  }

  saveChanges(): void {
    this.eventService.editEvent(this.event.eventId, this.event).subscribe(() => {
      this.router.navigate(['/']);
    });
  }

  cancel(): void {
    this.router.navigate(['/']);
  }
}