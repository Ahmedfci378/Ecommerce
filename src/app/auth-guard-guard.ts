import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { UserAuthService } from './api/user-auth-service';

export const authGuardGuard: CanActivateFn = (route, state) => {
 const loginAuth=inject(UserAuthService)
 const router=inject(Router)
 return true
  
  // if(loginAuth.getUserLogged()){

  //   return true;
  // }
  // else{
  //   router.navigate(['/login'])
  //   return false
  // }
};
