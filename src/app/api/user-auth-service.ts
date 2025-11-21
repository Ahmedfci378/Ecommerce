import { Injectable } from '@angular/core';
import { Login } from './../login/login';

@Injectable({
  providedIn: 'root',
})
export class UserAuthService {
  getUserLogged():boolean{
    return localStorage.getItem('auth') === 'true';

  }
  
  
}
