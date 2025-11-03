import { Component } from '@angular/core';
import { UserService } from '../service/user.service';
import { Router } from '@angular/router';
import { catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  username: string = '';
  password: string = '';
  loginError: string = '';

  constructor(private userService: UserService, private router: Router) {}

  login() {
    const user = { userName: this.username, password: this.password }; // ✅ Fix

    this.userService.loginUser(user).pipe(
      catchError((error) => {
        this.loginError = error.error || 'Invalid credentials. Please try again.';
        return throwError(() => error);
      })
    ).subscribe(
      (userData) => {
        if (userData) {
          this.router.navigate(['/dashboard']);
        }
      },
      (error) => {
        console.error('Login failed:', error);
      }
    );
  }
}
