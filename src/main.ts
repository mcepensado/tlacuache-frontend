import 'zone.js';
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app'; // o el nombre de tu componente raíz

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));