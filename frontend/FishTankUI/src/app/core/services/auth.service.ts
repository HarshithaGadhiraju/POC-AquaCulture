import { Injectable } from '@angular/core';
import { MOCK_USERS } from './mock-data';
import { User } from '../models/models';

const SESSION_KEY = 'ft_user';

@Injectable({ providedIn: 'root' })
export class AuthService {
  login(username: string, password: string): boolean {
    const user = MOCK_USERS.find(u => u.username === username && u.password === password);
    if (user) {
      sessionStorage.setItem(SESSION_KEY, JSON.stringify({ username: user.username, displayName: user.displayName }));
      return true;
    }
    return false;
  }

  logout(): void {
    sessionStorage.removeItem(SESSION_KEY);
  }

  getUser(): { username: string; displayName: string } | null {
    const data = sessionStorage.getItem(SESSION_KEY);
    return data ? JSON.parse(data) : null;
  }

  isLoggedIn(): boolean {
    return !!this.getUser();
  }
}
