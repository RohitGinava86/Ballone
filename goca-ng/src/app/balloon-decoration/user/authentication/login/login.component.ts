// login.component.ts
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  username: string = '';
  password: string = '';

  constructor(private router: Router) {}

  onLogin() {
    // Example login logic (you can modify based on your requirements)
    if (this.username === 'admin' && this.password === 'admin') {
      // Redirect to home page or any other page after login
      this.router.navigate(['/']);
    } else {
      alert('Invalid credentials!');
    }
  }
}
