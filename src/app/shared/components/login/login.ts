import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink, RouterOutlet } from "@angular/router";
import { Authservice, LoginRequest } from '../../service/authservice/authservice';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  loginData: LoginRequest = {
    email: '',
    password: ''
  };

  constructor(private auth: Authservice, private router: Router) {}

  onSubmit() {
    this.auth.login(this.loginData).subscribe({
      next: (res) => {

        if( res === 'Login Successful'){
          alert("Login Successful");
          this.router.navigate(['/home']);
        }else{
          alert(res);
        }
      },
      error: (err) => {
        alert("Login Faild");
        console.error('Login Error', err)
      }
    });
  }
 
}
