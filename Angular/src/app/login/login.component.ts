import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { environment } from '../../environment/enviroment';

@Component({
  selector: 'app-login',
  standalone: true,  // if using standalone component
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {

  loginForm!: FormGroup; // declare class property

  errorMessage: string | null = '';

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private http: HttpClient,
  ) {
    this.initForm();
  }

  initForm() {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.loginForm.invalid) {
      this.errorMessage = 'Please fill all fields';
      return;
    }

    const payload = this.loginForm.value;

    this.http.post(`${environment.apiUrl}/auth/login`, payload)
      .subscribe({
        next: (res: any) => {
          // Save token if backend returns one
          if (res.token) {
            localStorage.setItem('token', res.token);
          }
          this.router.navigate(['/home']);
        },
        error: () => {
          this.errorMessage = 'Invalid username or password';
        }
      });
  }
}
