import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Auth } from '../../../../core/services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
})
export class Login implements OnInit {
  username = '';
  password = '';
  loading = false;

  isLoggedIn = false;

  constructor(
    private authService: Auth,
    private router: Router,
  ) {}

  ngOnInit() {
    this.isLoggedIn = this.authService.isLoggedIn();
  }

  login() {
    this.loading = true;

    this.authService.login(this.username, this.password).subscribe(() => {
      this.loading = false;
      this.isLoggedIn = true;

      this.router.navigate(['/products']);
    });
  }

  logout() {
    this.authService.logout();

    this.isLoggedIn = false;
  }
}
