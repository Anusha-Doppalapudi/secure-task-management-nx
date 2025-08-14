import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../api.service';

@Component({
  standalone: true,
  selector: 'app-login',
  imports: [FormsModule],
  template: `
  <div class="card max-w-md mx-auto">
    <h2 class="text-xl font-semibold mb-4">Login</h2>

    <form (ngSubmit)="submit()">
      <label class="block mb-2 text-sm">Email</label>
      <input class="input mb-4" [(ngModel)]="email" name="email" placeholder="email" />

      <label class="block mb-2 text-sm">Password</label>
      <input class="input mb-4" [(ngModel)]="password" name="password" type="password" placeholder="password" />

      <button class="btn bg-blue-600 text-white w-full">Sign in</button>
    </form>

    <p class="text-sm mt-4" *ngIf="error()">{{ error() }}</p>

    <div class="text-xs mt-4 opacity-70">
      Try: owner@acme.com / owner123
    </div>
  </div>
  `
})
export class LoginComponent {
  email = '';
  password = '';
  error = signal<string | null>(null);

  constructor(private api: ApiService, private router: Router) {}

  submit() {
    this.api.login(this.email, this.password).subscribe({
      next: (res) => {
        localStorage.setItem('token', res.token);
        this.router.navigateByUrl('/tasks');
      },
      error: (err) => this.error.set(err.error?.message ?? 'Login failed')
    });
  }
}
