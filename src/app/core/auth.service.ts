import { Injectable, computed, signal } from '@angular/core';

interface AuthState {
  username: string;
  password: string;
}

const STORAGE_KEY = 'compras_frontend_auth';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly authState = signal<AuthState | null>(this.loadState());

  readonly isAuthenticated = computed(() => !!this.authState());

  login(username: string, password: string): void {
    const newState = { username, password };
    this.authState.set(newState);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newState));
  }

  logout(): void {
    this.authState.set(null);
    localStorage.removeItem(STORAGE_KEY);
  }

  getAuthorizationHeader(): string | null {
    const state = this.authState();
    if (!state) {
      return null;
    }

    return `Basic ${btoa(`${state.username}:${state.password}`)}`;
  }

  private loadState(): AuthState | null {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return null;
    }

    try {
      const parsed = JSON.parse(raw) as AuthState;
      if (parsed.username && parsed.password) {
        return parsed;
      }
      return null;
    } catch {
      return null;
    }
  }
}

