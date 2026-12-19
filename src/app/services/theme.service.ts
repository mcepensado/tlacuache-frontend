// src/app/services/theme.service.ts
import { Injectable, effect, signal } from '@angular/core';

export type SuiteTheme = 'light' | 'dark';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly storageKey = 'suite_theme';
  readonly theme = signal<SuiteTheme>(this.readInitialTheme());

  constructor() {
    effect(() => {
      const mode = this.theme();
      if (typeof document !== 'undefined') {
        document.documentElement.setAttribute('data-theme', mode);
        document.documentElement.style.colorScheme = mode;
      }
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(this.storageKey, mode);
      }
    });
  }

  toggle(): void {
    this.theme.update(current => (current === 'light' ? 'dark' : 'light'));
  }

  setTheme(mode: SuiteTheme): void {
    this.theme.set(mode);
  }

  private readInitialTheme(): SuiteTheme {
    if (typeof localStorage !== 'undefined') {
      const saved = localStorage.getItem(this.storageKey);
      if (saved === 'light' || saved === 'dark') {
        return saved;
      }
    }
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return 'light';
  }
}