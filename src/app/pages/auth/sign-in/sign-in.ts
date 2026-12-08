import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators
} from '@angular/forms';

@Component({
  selector: 'app-sign-in',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './sign-in.html',
  styleUrl: './sign-in.scss'
})
export class SignIn {

  private fb = inject(FormBuilder);
  private router = inject(Router);

  isSignUp = false;

  showSignInPassword = false;
  showSignUpPassword = false;
  showConfirmPassword = false;

  // SIGN IN FORM
  signInForm = this.fb.group({
    identifier: [
      '',
      [
        Validators.required,
        Validators.pattern(
          /^(?:[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}|[A-Za-z][A-Za-z0-9_]{2,})$/
        )
      ]
    ],

    password: [
      '',
      [
        Validators.required,
        Validators.minLength(8)
      ]
    ]
  });

  // SIGN UP FORM
  signUpForm = this.fb.group(
    {
      fullName: [
        '',
        [
          Validators.required,
          Validators.minLength(3),
          Validators.pattern(/^[a-zA-Z ]+$/)
        ]
      ],

      username: [
        '',
        [
          Validators.required,
          Validators.minLength(3),
          Validators.maxLength(20),
          Validators.pattern(/^[a-zA-Z][a-zA-Z0-9_]*$/)
        ]
      ],

      email: [
        '',
        [
          Validators.required,
          Validators.email
        ]
      ],

      phone: [
        '',
        [
          Validators.required,
          Validators.pattern(/^\+?[0-9]{10,15}$/)
        ]
      ],

      password: [
        '',
        [
          Validators.required,
          Validators.minLength(8)
        ]
      ],

      confirmPassword: [
        '',
        Validators.required
      ]
    },
    {
      validators: this.passwordMatchValidator
    }
  );

  // CONFIRM PASSWORD VALIDATION
  passwordMatchValidator(
    control: AbstractControl
  ): ValidationErrors | null {

    const password = control.get('password')?.value;
    const confirmPassword = control.get('confirmPassword')?.value;

    if (!confirmPassword) {
      return null;
    }

    return password === confirmPassword
      ? null
      : { passwordMismatch: true };
  }

  // SLIDE BETWEEN FORMS
  switchMode() {
    this.isSignUp = !this.isSignUp;

    this.signInForm.reset();
    this.signUpForm.reset();

    this.showSignInPassword = false;
    this.showSignUpPassword = false;
    this.showConfirmPassword = false;
  }

  // SIGN IN
 onSignIn() {
  if (this.signInForm.invalid) {
    this.signInForm.markAllAsTouched();
    return;
  }

  this.router.navigateByUrl('/dashboard');
}
  // SIGN UP
  onSignUp() {
    if (this.signUpForm.invalid) {
      this.signUpForm.markAllAsTouched();
      return;
    }

    console.log('Sign up details:', this.signUpForm.value);

    this.router.navigateByUrl('/dashboard');
  }
}