import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Notificationserv {
  notificatios:string[]=[
    "Ahmed",
    "Abdelhameed",
    "MEARN",
    "developer"
  ]
  getNotifications():Observable<string[]>{
    return of(this.notificatios);
  }
}
