import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CardModule } from 'primeng/card';
import { TagModule } from 'primeng/tag';
import { ButtonModule } from 'primeng/button';
import { TlacuacheService } from '../../services/tlacuache.service';
import { AppConfigResponse, ResumenResponse } from '../../models/tlacuache.models';

@Component({
  selector: 'app-resumen',
  standalone: true,
  imports: [CommonModule, RouterModule, CardModule, TagModule, ButtonModule],
  template: `
    <div class="p-4">
      <div class="flex justify-content-between align-items-center mb-4">
        <div>
          <h2 class="m-0 text-2xl font-bold" style="color: var(--tlacuache-primary)">
            Panel de Resumen - Tlacuache
          </h2>
          <p class="m-0 text-color-secondary">
            Estado general de Servicios de Internet y Enlaces Dedicados L2L del Instituto
          </p>
        </div>
        <button pButton label="Imprimir Resumen" icon="pi pi-print" class="p-button-outlined no-print" (click)="imprimir()"></button>
      </div>

      <div class="grid mb-4" *ngIf="resumen">
        <div class="col-12 md:col-3">
          <p-card styleClass="shadow-1">
            <div class="text-500 font-medium mb-2">Servicios de Internet</div>
            <div class="text-3xl font-bold text-900">{{ resumen.total_servicios_internet }}</div>
            <span class="text-green-600 text-sm">Configurados en el sistema</span>
          </p-card>
        </div>
        <div class="col-12 md:col-3">
          <p-card styleClass="shadow-1">
            <div class="text-500 font-medium mb-2">Enlaces Dedicados L2L</div>
            <div class="text-3xl font-bold text-900">{{ resumen.total_enlaces_l2l }}</div>
            <span class="text-blue-600 text-sm">Monitoreo ICMP activo</span>
          </p-card>
        </div>
        <div class="col-12 md:col-3">
          <p-card styleClass="shadow-1">
            <div class="text-500 font-medium mb-2">Incidentes Activos</div>
            <div class="text-3xl font-bold" [ngClass]="resumen.incidentes_activos > 0 ? 'text-red-600' : 'text-green-600'">
              {{ resumen.incidentes_activos }}
            </div>
            <span class="text-500 text-sm">Reportes abiertos ante proveedor</span>
          </p-card>
        </div>
        <div class="col-12 md:col-3">
          <p-card styleClass="shadow-1">
            <div class="text-500 font-medium mb-2">Reinicios L2L (Mes)</div>
            <div class="text-3xl font-bold text-900">{{ resumen.reinicios_l2l_mes }}</div>
            <span class="text-500 text-sm">Intentos de desbloqueo local</span>
          </p-card>
        </div>
      </div>

      <div class="grid" *ngIf="config">
        <div class="col-12 lg:col-6">
          <p-card header="Servicios de Internet" styleClass="shadow-1 h-full">
            <div *ngFor="let srv of config.servicios_internet" class="p-3 mb-2 border-round surface-100 flex justify-content-between align-items-center">
              <div>
                <div class="font-bold text-900">{{ srv.nombre }}</div>
                <div class="text-sm text-600">{{ srv.proveedor }} | Cuenta: {{ srv.numero_cuenta }} | Tel: {{ srv.telefono_soporte }}</div>
              </div>
              <a [routerLink]="['/atenciones', 'INTERNET', srv.id]" pButton label="Atenciones" icon="pi pi-wrench" class="p-button-sm"></a>
            </div>
          </p-card>
        </div>

        <div class="col-12 lg:col-6">
          <p-card header="Enlaces Dedicados L2L" styleClass="shadow-1 h-full">
            <div *ngFor="let l2l of config.enlaces_l2l" class="p-3 mb-2 border-round surface-100">
              <div class="flex justify-content-between align-items-center mb-2">
                <div class="font-bold text-900">{{ l2l.nombre }}</div>
                <p-tag [value]="l2l.identificador_enlace" severity="info"></p-tag>
              </div>
              <div class="text-sm text-600 mb-3">
                {{ l2l.extremo_local.nombre }} ({{ l2l.extremo_local.ip }}) ⟷ {{ l2l.extremo_remoto.nombre }} ({{ l2l.extremo_remoto.ip }})
              </div>
              <div class="flex gap-2 flex-wrap">
                <a [routerLink]="['/atenciones', 'L2L', l2l.id]" pButton label="Atenciones" icon="pi pi-wrench" class="p-button-sm"></a>
                <a [routerLink]="['/monitoreo', l2l.id]" pButton label="Monitoreo Ping" icon="pi pi-chart-line" class="p-button-sm p-button-info"></a>
                <a [routerLink]="['/reinicios', l2l.id]" pButton label="Reinicios" icon="pi pi-refresh" class="p-button-sm p-button-warning"></a>
              </div>
            </div>
          </p-card>
        </div>
      </div>
    </div>
  `
})
export class ResumenComponent implements OnInit {
  private service = inject(TlacuacheService);
  resumen: ResumenResponse | null = null;
  config: AppConfigResponse | null = null;

  ngOnInit(): void {
    this.service.config$.subscribe(c => this.config = c);
    this.service.getResumen().subscribe(r => this.resumen = r);
  }

  imprimir(): void {
    window.print();
  }
}