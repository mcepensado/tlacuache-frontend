import { Routes } from '@angular/router';
import { ResumenComponent } from './pages/resumen/resumen';
import { AtencionesComponent } from './pages/atenciones/atenciones';
import { MonitoreoComponent } from './pages/monitoreo/monitoreo';
import { ReiniciosComponent } from './pages/reinicios/reinicios';

export const routes: Routes = [
  { path: '', redirectTo: 'resumen', pathMatch: 'full' },
  { path: 'resumen', component: ResumenComponent },
  { path: 'atenciones/:tipo/:recursoId', component: AtencionesComponent },
  { path: 'monitoreo/:enlaceId', component: MonitoreoComponent },
  { path: 'reinicios/:enlaceId', component: ReiniciosComponent },
  { path: '**', redirectTo: 'resumen' }
];