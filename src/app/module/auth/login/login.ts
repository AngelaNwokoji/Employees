import { Component } from '@angular/core';
import { Ilogin } from '../auth.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  loginForm: Ilogin = {
    email: '',
    password: ''
  };

  showPassword = false;

  constructor(private router: Router) {}

  submitLoginDetails() {
    this.router.navigateByUrl('/app');
  }
}
