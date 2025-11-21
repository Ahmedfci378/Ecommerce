import { Component } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-reactiveform',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './reactiveform.html',
  styleUrl: './reactiveform.css',
})
export class Reactiveform {
  userForm = new FormGroup({
    firstName: new FormControl('', [
      Validators.required,
      Validators.minLength(5),
      Validators.maxLength(10),
    ]),
    lastName: new FormControl('', Validators.required),
    email: new FormControl('', [Validators.required, Validators.email]),
    imageUrl: new FormControl('', Validators.required),
  });

  users: any[] = [];

  saveUser() {
    if (this.userForm.invalid) return;

    this.users.push(this.userForm.value);
    this.userForm.reset();
  }

  get firstName() {
    return this.userForm.get('firstName')!;
  }
  
  get lastName() {
    return this.userForm.get('lastName')!;
  }
  
  get email() {
    return this.userForm.get('email')!;
  }
  
  get imageUrl() {
    return this.userForm.get('imageUrl')!;
  }
  

}