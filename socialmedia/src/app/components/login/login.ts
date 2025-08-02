import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Userservice } from '../../services/login';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  isLoading = false;
  errorMessage = '';

  constructor(
    private _userservice: Userservice,
    private router: Router
  ) {}

  LoginForm: FormGroup = new FormGroup({
    username: new FormControl('', [Validators.required]),
    password: new FormControl('', [Validators.required]),
    remember: new FormControl(false, [])
  });

  async submitLoginForm(form: FormGroup): Promise<void> {
    if (form.invalid) {
      form.markAllAsTouched();
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    try {
      const loginResponse = await this._userservice.login(
        form.value.username, 
        form.value.password
      );

      const storage = form.value.remember ? localStorage : sessionStorage;
      storage.setItem('authToken', loginResponse.token);

      await this._userservice.getCurrentUser();

      this.router.navigate(['/']); // Adjust route as needed

    } catch (error: any) {
      this.errorMessage = error.message || 'Login failed. Please try again.';
    } finally {
      this.isLoading = false;
    }
  }
}