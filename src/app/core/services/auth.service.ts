import { Injectable, signal,inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { tap, catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  private useMock = true;
  private apiUrl = 'https://fakestoreapi.com/auth/login'; 
  private _user = signal<any>(this.loadUser());

  user = this._user.asReadonly();

  constructor() {}
  private loadUser() {
    const raw = localStorage.getItem('user');
    return raw ? JSON.parse(raw) : null;
  }

  private saveUser(user: any) {
    localStorage.setItem('user', JSON.stringify(user));
    this._user.set(user);
  }
  logout() {
    localStorage.removeItem('user');
    this._user.set(null);
  }

  isLoggedIn(): boolean {
    return !!this._user();
  }
  signup(data: { name: string; email: string; password: string }): Observable<any> {
    if (this.useMock) {
      const newUser = { ...data, id: Date.now(), token: 'mock-jwt-token' };
      this.saveUser(newUser);
      return of(newUser);
    } else {
     
      return throwError(() => new Error('Signup not supported on fakestoreapi'));
    }
  }
  login(data: { email: string; password: string }): Observable<any> {
    if (this.useMock) {
      const stored = this.loadUser();
      if (stored && stored.email === data.email && stored.password === data.password) {
        return of(stored);
      }
      return throwError(() => new Error('Invalid credentials'));
    } else {
      return this.http.post(this.apiUrl, {
        username: data.email,
        password: data.password
      }).pipe(
        tap((res: any) => {
          const user = { ...data, token: res.token };
          this.saveUser(user);
        }),
        catchError(err => throwError(() => new Error(err.message)))
      );
    }
  }
}
