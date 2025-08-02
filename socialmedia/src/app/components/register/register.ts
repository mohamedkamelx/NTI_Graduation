import { Component } from '@angular/core';
import { RegisterService } from '../../services/register';
import { Router } from '@angular/router';
import { FormControl, FormGroup, Validators, AbstractControl } from '@angular/forms';

@Component({
  selector: 'app-register',
  standalone: false,
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {
  isLoading = false;
  errorMessage = '';
  successMessage = '';
  showPassword = false;
  showConfirmPassword = false;

  constructor(
    private _reg: RegisterService,
    private router: Router
  ) {}

  // Custom validator for password matching
  passwordMatchValidator = (control: AbstractControl) => {
    const password = control.get('password');
    const confirmPassword = control.get('passwordconfirm');
    
    if (password && confirmPassword && password.value !== confirmPassword.value) {
      return { passwordMismatch: true };
    }
    return null;
  };

  // FIXED: Changed name from LoginForm to RegisterForm
  RegisterForm: FormGroup = new FormGroup({
    username: new FormControl('', [
      Validators.required,
      Validators.minLength(3)
    ]),
    password: new FormControl('', [
      Validators.required,
      Validators.minLength(6)
    ]),
    passwordconfirm: new FormControl('', [Validators.required])
  }, { validators: this.passwordMatchValidator });

  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  toggleConfirmPasswordVisibility(): void {
    this.showConfirmPassword = !this.showConfirmPassword;
  }

  async submitRegForm(form: FormGroup): Promise<void> {
    // Clear previous messages
    this.errorMessage = '';
    this.successMessage = '';

    if (form.invalid) {
      form.markAllAsTouched();
      return;
    }

    this.isLoading = true;

    try {
      // FIXED: Added password confirmation validation
      if (form.value.password !== form.value.passwordconfirm) {
        throw new Error('not matched');
      }

      const registerResponse = await this._reg.register(
        form.value.username, 
        form.value.password
      );

      // FIXED: Show success message before redirecting
      this.successMessage = 'created succefully';
      
      // Wait 2 seconds before redirecting
      setTimeout(() => {
        this.router.navigate(['/login']); 
      }, 2000);

    } catch (error: any) {
      // FIXED: Show error message to user
      this.errorMessage = error.message || 'failed to create account';
      console.error('Registration error:', error);
    } finally {
      this.isLoading = false;
    }
  }
}