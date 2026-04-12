import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class NotificationService {
  // 🔥 Subject to emit messages
  private notificationSubject = new Subject<string>();

  // Observable for components to listen
  notification$ = this.notificationSubject.asObservable();

  // Emit event
  notify(message: string) {
    this.notificationSubject.next(message);
  }
}
