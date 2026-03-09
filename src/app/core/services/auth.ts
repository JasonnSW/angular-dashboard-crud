import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { CookieService } from 'ngx-cookie-service';
import { tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  private apiUrl = `${environment.apiUrl}/auth/login`;

  constructor(
    private http: HttpClient,
    private cookieService: CookieService,
  ) {}

  login(username: string, password: string) {
    return this.http
      .post<any>(this.apiUrl, {
        username,
        password,
      })
      .pipe(
        tap((res) => {
          this.cookieService.set('token', res.token, 1, '/');
        }),
      );
  }

  logout() {
    this.cookieService.delete('token');
  }

  getToken() {
    return this.cookieService.get('token');
  }

  isLoggedIn() {
    return this.cookieService.check('token');
  }
}
