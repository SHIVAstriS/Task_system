
import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../services/auth';

@Component({
  selector: 'app-sign-in',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './sign-in.html',
  styleUrl: './sign-in.scss'
})
export class SignIn {

  showPassword = false;

  constructor(
    private router: Router,
    private authService: AuthService
  ) {}

  onSignIn(form: NgForm) {

    if (form.invalid) {
      form.form.markAllAsTouched();
      return;
    }

    console.log('Sign In Details:', form.value);

    this.authService.login();

    this.router.navigateByUrl('/dashboard');
  }
}
