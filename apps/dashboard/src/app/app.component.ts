import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  template: `
  <div class="container">
    <header class="flex items-center justify-between mb-6">
      <h1 class="text-2xl font-bold">🔐 Secure Task Management</h1>
      <nav class="flex gap-4 text-sm">
        <a routerLink="/tasks" class="underline">Tasks</a>
        <a routerLink="/login" class="underline">Login</a>
      </nav>
    </header>
    <router-outlet></router-outlet>
  </div>
  `
})
export class AppComponent {}
