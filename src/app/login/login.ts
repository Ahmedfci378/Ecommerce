import { Component, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  username = '';
  password = '';
  errorMsg = '';

  http = inject(HttpClient);
  router = inject(Router);

  login() {
    this.http.get<any>('https://dummyjson.com/users').subscribe({
      next: (res) => {
        const user = res.users.find(
          (u: any) =>
            u.username === this.username && u.password === this.password
        );

        if (user) {
          localStorage.setItem('auth', JSON.stringify({ auth: true }));
          this.router.navigateByUrl('productlist'); 
        } else {
          this.errorMsg = 'Invalid username or password';
        }
      },
      error: () => {
        this.errorMsg = 'Failed to connect to server';
      },
    });
  }
}