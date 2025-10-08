import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';   // ✅ for [(ngModel)]
import { CommonModule } from '@angular/common'; // ✅ for *ngIf
import { AuthService } from '../../../services/auth';

@Component({
  selector: 'app-register',
  templateUrl: './register.html',
  styleUrls: ['./register.css'],
  standalone: true,
  // 👇 Required for standalone components using *ngIf or ngModel
  imports: [CommonModule, FormsModule]
})
export class Register {
  name = '';
  email = '';
  password = '';
  error = '';

  constructor(private authService: AuthService, private router: Router) {}

  register() {
    this.authService.register({ name: this.name, email: this.email, password: this.password })
      .subscribe({
        next: () => this.router.navigate(['/login']),
        error: (err) => this.error = err.error || 'Registration failed'
      });
  }
}
