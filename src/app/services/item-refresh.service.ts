import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ItemRefreshService {
  private refreshSubject = new Subject<void>();
  
  // Observable to subscribe to refresh events
  refresh$ = this.refreshSubject.asObservable();
  
  // Call this after insert/update/delete success
  triggerRefresh(): void {
    this.refreshSubject.next();
  }
}
