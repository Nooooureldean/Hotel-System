import { Injectable } from '@angular/core';
import { BehaviorSubject, map } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class NotificationService {

  private notifications = new BehaviorSubject<string[]>([])
  
  notifications$ = this.notifications.asObservable()

  notificationCount$ = this.notifications$.pipe(
  map(n => n.length));

  addNotification(message: string) {
  const current = this.notifications.getValue(); 
  const updated = [...current, message]; 
  this.notifications.next(updated); 
}

Show(message:string)
{
  alert(message)
}

  clearNotifications() {
    this.notifications.next([]);
  }
}
