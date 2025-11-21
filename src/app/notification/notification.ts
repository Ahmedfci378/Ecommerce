import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Notificationserv } from '../api/notificationserv';

@Component({
  selector: 'app-notification',
  imports: [AsyncPipe],
  templateUrl: './notification.html',
  styleUrl: './notification.css',
})
export class Notification {

  notifiy: string[] = [];
  service =inject(Notificationserv).getNotifications();
  // constructor(){

  //   this.service.getNotifications().subscribe((notifications)=>{
  //     this.notifiy= notifications;
  
  //   })
  // }
}
