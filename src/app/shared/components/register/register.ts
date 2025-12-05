import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Authservice, signupRequest } from '../../service/authservice/authservice';

@Component({
  selector: 'app-register',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {

  signupData: signupRequest ={
    username: '',
    email: '',
    password: '',
    phoneNo: null
  };

  constructor(private auth: Authservice) {}

  onSubmit(){
    this.auth.signup(this.signupData)
    .subscribe({
      next: (res)=> console.log('Signup Success', res),
      error: (err) => console.error('Signup Error', err)
    })
  }
}
