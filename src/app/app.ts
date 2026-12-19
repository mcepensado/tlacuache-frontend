// src/app/app.ts
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TlacuacheService } from './services/tlacuache.service';
import { ThemeService } from './services/theme.service';
import { AppConfigResponse } from './models/tlacuache.models';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  private service = inject(TlacuacheService);
  protected themeService = inject(ThemeService);

  config: AppConfigResponse | null = null;
  fechaHoy = new Date();

  ngOnInit(): void {
    this.service.loadConfig().subscribe(cfg => this.config = cfg);
  }
}