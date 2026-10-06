import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CampusEvent } from '../event.model';

@Injectable({
  providedIn: 'root'
})
export class EventService {
  private apiUrl = 'https://localhost:7284/api/Event';

  constructor(private http: HttpClient) {}

  getAllEvents(): Observable<CampusEvent[]> {
    return this.http.get<CampusEvent[]>(this.apiUrl);
  }

  getEventById(id: number): Observable<CampusEvent> {
    return this.http.get<CampusEvent>(`${this.apiUrl}/${id}`);
  }

  addEvent(event: CampusEvent): Observable<CampusEvent> {
    return this.http.post<CampusEvent>(this.apiUrl, event);
  }

  editEvent(id: number, event: CampusEvent): Observable<CampusEvent> {
    return this.http.put<CampusEvent>(`${this.apiUrl}/${id}`, event);
  }

  deleteEvent(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}