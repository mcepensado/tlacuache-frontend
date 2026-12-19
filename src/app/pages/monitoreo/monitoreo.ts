// src/app/monitoreo/monitoreo.ts
import { Component, OnInit, ViewChild, effect, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CardModule } from 'primeng/card';
import { ChartModule, UIChart } from 'primeng/chart';
import { SelectModule } from 'primeng/select';
import { ButtonModule } from 'primeng/button';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { TlacuacheService } from '../../services/tlacuache.service';
import { ThemeService } from '../../services/theme.service';
import { EnlaceL2L, PingResultado } from '../../models/tlacuache.models';

@Component({
  selector: 'app-monitoreo',
  standalone: true,
  imports: [
    CommonModule, FormsModule, CardModule, ChartModule,
    SelectModule, ButtonModule, TableModule, TagModule
  ],
  styles: [`
    :host {
      --tbl-surface: var(--suite-surface, #ffffff);
      --tbl-border: var(--suite-border, #cbd5e1);
      --tbl-border-subtle: var(--suite-border-subtle, #e2e8f0);
      --tbl-text: var(--suite-text, #0f172a);
      --tbl-muted: var(--suite-text-muted, #64748b);
      --app-accent: var(--app-primary, var(--tlacuache-primary, #1B4F72));
      --app-accent-dark: var(--app-primary-dark, #154360);
      --app-accent-text: var(--app-primary-text, var(--app-accent));
    }

    .toolbar-bar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.6rem;
      background-color: var(--tbl-surface);
      border: 1px solid var(--tbl-border);
      border-radius: 10px;
      padding: 0.65rem 0.85rem;
      margin-bottom: 1rem;
    }
    .toolbar-group {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.5rem;
    }
    .toolbar-label {
      font-size: 0.85rem;
      font-weight: 600;
      color: var(--tbl-muted);
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
    }
    .date-input {
      min-height: 2.25rem;
      box-sizing: border-box;
      border: 1px solid var(--tbl-border);
      border-radius: 8px;
      padding: 0.35rem 0.6rem;
      background-color: var(--tbl-surface);
      color: var(--tbl-text);
      font-size: 0.875rem;
      color-scheme: light dark;
    }
    .date-input:focus {
      outline: none;
      border-color: var(--app-accent);
      box-shadow: 0 0 0 2px color-mix(in srgb, var(--app-accent) 18%, transparent);
    }

    :host ::ng-deep .rango-select.p-select {
      min-width: 11.5rem;
      min-height: 2.25rem;
      display: inline-flex;
      align-items: center;
      background-color: var(--tbl-surface);
      border: 1px solid var(--tbl-border);
      border-radius: 8px;
      color: var(--tbl-text);
    }
    :host ::ng-deep .rango-select .p-select-label {
      color: var(--tbl-text);
      padding: 0.4rem 0.65rem;
      font-size: 0.875rem;
    }

    :host ::ng-deep .suite-card.p-card {
      background: var(--tbl-surface);
      color: var(--tbl-text);
      border: 1px solid var(--tbl-border);
      border-radius: 12px;
      box-shadow: var(--suite-shadow);
    }
    :host ::ng-deep .suite-card .p-card-body {
      padding: 1rem 1.15rem;
    }
    :host ::ng-deep .suite-card .p-card-title {
      color: var(--app-accent-text);
      font-size: 1rem;
      font-weight: 700;
      margin-bottom: 0.75rem;
    }

    :host ::ng-deep button.p-button.suite-btn-primary {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      background-color: var(--app-accent);
      color: #ffffff;
      border: 1px solid var(--app-accent);
      border-radius: 8px;
      padding: 0.45rem 0.85rem;
      font-size: 0.875rem;
      font-weight: 600;
    }
    :host ::ng-deep button.p-button.suite-btn-primary:hover:not(:disabled) {
      background-color: var(--app-accent-dark);
      border-color: var(--app-accent-dark);
    }
    :host ::ng-deep button.p-button.suite-btn-secondary {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      background-color: var(--tbl-surface);
      color: var(--app-accent-text);
      border: 1px solid var(--tbl-border);
      border-radius: 8px;
      padding: 0.45rem 0.85rem;
      font-size: 0.875rem;
      font-weight: 600;
    }
    :host ::ng-deep button.p-button.suite-btn-secondary:hover:not(:disabled) {
      background-color: color-mix(in srgb, var(--app-accent) 8%, var(--tbl-surface));
      border-color: var(--app-accent-text);
    }
    :host ::ng-deep button.p-button:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  `],
  template: `
    <div class="p-4">
      <div class="mb-3">
        <h2 class="m-0 text-2xl font-bold" style="color: var(--app-primary-text, var(--app-primary, var(--tlacuache-primary)))">
          Monitoreo ICMP L2L: {{ enlace?.nombre || enlaceId }}
        </h2>
        <p class="m-0" style="color: var(--suite-text-muted)" *ngIf="enlace">
          Extremo Local: <b>{{ enlace.extremo_local.nombre }} ({{ enlace.extremo_local.ip }})</b> |
          Extremo Remoto: <b>{{ enlace.extremo_remoto.nombre }} ({{ enlace.extremo_remoto.ip }})</b> |
          Umbral: <b>{{ enlace.umbral_ms }} ms</b>
        </p>
      </div>

      <div class="toolbar-bar no-print">
        <div class="toolbar-group">
          <p-select
            styleClass="rango-select"
            [options]="rangosHoras"
            optionLabel="label"
            optionValue="value"
            [(ngModel)]="rangoSeleccionado"
            (onChange)="onRangoChange()"
            appendTo="body">
          </p-select>

          <label class="toolbar-label">
            Inicio:
            <input
              type="datetime-local"
              class="date-input"
              [(ngModel)]="fechaInicio"
              (change)="onFechaManualChange()" />
          </label>

          <label class="toolbar-label">
            Fin:
            <input
              type="datetime-local"
              class="date-input"
              [(ngModel)]="fechaFin"
              (change)="onFechaManualChange()" />
          </label>

          <button
            pButton
            type="button"
            icon="pi pi-check"
            label="Aplicar"
            class="suite-btn-primary"
            (click)="aplicarRango()">
          </button>
        </div>

        <div class="toolbar-group" style="margin-left: auto;">
          <button
            pButton
            type="button"
            icon="pi pi-download"
            label="CSV"
            class="suite-btn-secondary"
            [disabled]="!resultados.length"
            (click)="exportarCSV()">
          </button>
          <button
            pButton
            type="button"
            icon="pi pi-image"
            label="Imagen"
            class="suite-btn-secondary"
            (click)="exportarImagen()">
          </button>
          <button
            pButton
            type="button"
            icon="pi pi-print"
            label="Imprimir"
            class="suite-btn-secondary"
            (click)="imprimir()">
          </button>
          <button
            pButton
            type="button"
            [icon]="mostrarEventos ? 'pi pi-eye-slash' : 'pi pi-list'"
            [label]="'Eventos (' + anomalias.length + ')'"
            class="suite-btn-secondary"
            (click)="mostrarEventos = !mostrarEventos">
          </button>
        </div>
      </div>

      <p-card styleClass="suite-card mb-4">
        <div style="height: 380px; position: relative;">
          <p-chart #chartRef type="line" [data]="chartData" [options]="chartOptions" height="380px"></p-chart>
        </div>
      </p-card>

      <p-card *ngIf="mostrarEventos" header="Últimos Eventos / Anomalías Registradas" styleClass="suite-card">
        <p-table [value]="anomalias" [paginator]="true" [rows]="8" styleClass="suite-table">
          <ng-template pTemplate="header">
            <tr>
              <th>Fecha y Hora</th>
              <th>IP Destino</th>
              <th>Latencia (ms)</th>
              <th>Estado</th>
              <th>Detalle</th>
            </tr>
          </ng-template>
          <ng-template pTemplate="body" let-r>
            <tr>
              <td>{{ r.fecha_hora }}</td>
              <td>{{ r.ip_destino }}</td>
              <td>{{ r.latencia_ms !== null ? (r.latencia_ms | number:'1.2-3') + ' ms' : 'N/A' }}</td>
              <td>
                <p-tag [value]="r.estado" [severity]="r.estado === 'APTO' ? 'success' : (r.estado === 'LATENCIA ALTA' ? 'warn' : 'danger')" />
              </td>
              <td>{{ r.error_detalle }}</td>
            </tr>
          </ng-template>
          <ng-template pTemplate="emptymessage">
            <tr>
              <td colspan="5" class="text-center p-3">Sin anomalías registradas en el rango seleccionado.</td>
            </tr>
          </ng-template>
        </p-table>
      </p-card>
    </div>
  `
})
export class MonitoreoComponent implements OnInit {
  @ViewChild('chartRef') chartRef?: UIChart;

  private route = inject(ActivatedRoute);
  private service = inject(TlacuacheService);
  private themeService = inject(ThemeService);

  enlaceId = '';
  enlace: EnlaceL2L | undefined;
  rangoSeleccionado: number | 'custom' = 8;
  fechaInicio = '';
  fechaFin = '';
  mostrarEventos = false;
  resultados: PingResultado[] = [];
  anomalias: PingResultado[] = [];

  rangosHoras: { label: string; value: number | 'custom' }[] = [
    { label: 'Última 1 hora', value: 1 },
    { label: 'Últimas 6 horas', value: 6 },
    { label: 'Últimas 8 horas', value: 8 },
    { label: 'Últimas 24 horas', value: 24 },
    { label: 'Últimos 7 días', value: 168 },
    { label: 'Rango personalizado', value: 'custom' }
  ];

  chartData: unknown;
  chartOptions: Record<string, unknown> = this.buildChartOptions(false);

  constructor() {
    effect(() => {
      const isDark = this.themeService.theme() === 'dark';
      this.chartOptions = this.buildChartOptions(isDark);
      queueMicrotask(() => this.chartRef?.refresh());
    });
  }

  ngOnInit(): void {
    this.aplicarPresetHoras(8);
    this.route.paramMap.subscribe(params => {
      this.enlaceId = params.get('enlaceId') || '';
      this.service.config$.subscribe(cfg => {
        this.enlace = cfg?.enlaces_l2l.find(e => e.id === this.enlaceId);
      });
      this.cargarGrafica();
    });
  }

  private buildChartOptions(isDark: boolean): Record<string, unknown> {
    const textColor = isDark ? '#f1f5f9' : '#2c3e50';
    const mutedColor = isDark ? '#94a3b8' : '#64748b';
    const gridColor = isDark ? 'rgba(148, 163, 184, 0.14)' : 'rgba(15, 23, 42, 0.08)';

    return {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          labels: { color: textColor }
        }
      },
      scales: {
        x: {
          ticks: { color: mutedColor, maxRotation: 45, minRotation: 45 },
          grid: { color: gridColor }
        },
        y: {
          beginAtZero: true,
          title: { display: true, text: 'Latencia Ping (ms)', color: textColor },
          ticks: { color: mutedColor },
          grid: { color: gridColor }
        }
      }
    };
  }

  private toDatetimeLocalValue(date: Date): string {
    const offsetMs = date.getTimezoneOffset() * 60 * 1000;
    return new Date(date.getTime() - offsetMs).toISOString().slice(0, 16);
  }

  private aplicarPresetHoras(horas: number): void {
    const ahora = new Date();
    const inicio = new Date(ahora.getTime() - horas * 60 * 60 * 1000);
    this.fechaFin = this.toDatetimeLocalValue(ahora);
    this.fechaInicio = this.toDatetimeLocalValue(inicio);
  }

  onRangoChange(): void {
    if (typeof this.rangoSeleccionado === 'number') {
      this.aplicarPresetHoras(this.rangoSeleccionado);
      this.cargarGrafica();
    }
  }

  onFechaManualChange(): void {
    this.rangoSeleccionado = 'custom';
  }

  aplicarRango(): void {
    if (typeof this.rangoSeleccionado === 'number') {
      this.aplicarPresetHoras(this.rangoSeleccionado);
    }
    this.cargarGrafica();
  }

  cargarGrafica(): void {
    const esCustom = this.rangoSeleccionado === 'custom';
    let inicioMs: number | null = null;
    let finMs: number | null = null;

    const params: { horas?: number; start?: string; end?: string } = {};

    if (esCustom) {
      if (!this.fechaInicio || !this.fechaFin) return;
      const dInicio = new Date(this.fechaInicio);
      const dFin = new Date(this.fechaFin);
      if (isNaN(dInicio.getTime()) || isNaN(dFin.getTime()) || dInicio > dFin) return;

      inicioMs = dInicio.getTime();
      finMs = dFin.getTime();
      params.start = dInicio.toISOString();
      params.end = dFin.toISOString();
    } else {
      const horasNum = Number(this.rangoSeleccionado);
      params.horas = horasNum;
      if (this.fechaInicio && this.fechaFin) {
        const dInicio = new Date(this.fechaInicio);
        const dFin = new Date(this.fechaFin);
        if (!isNaN(dInicio.getTime()) && !isNaN(dFin.getTime())) {
          inicioMs = dInicio.getTime();
          finMs = dFin.getTime();
        }
      }
    }

    this.service.getMonitoreoL2L(this.enlaceId, params).subscribe((raw: any[]) => {
      const umbral = this.enlace?.umbral_ms ?? 50;

      let registros = raw || [];
      if (inicioMs !== null && finMs !== null) {
        const dentroRango = registros.filter(item => {
          const rawTs = item.timestamp ?? item.fecha_hora;
          if (!rawTs) return false;
          const t = new Date(rawTs).getTime();
          return !isNaN(t) && t >= inicioMs! && t <= finMs!;
        });
        if (dentroRango.length > 0 || esCustom) {
          registros = dentroRango;
        }
      }

      this.resultados = registros.map((item, idx) => {
        const ip = item.metadata?.ip ?? item.ip_destino ?? '';
        const ts = item.timestamp ?? item.fecha_hora ?? '';
        const fechaLocal = ts ? new Date(ts).toLocaleString('es-MX', { hour12: false }) : '';
        const lat = typeof item.latencia_ms === 'number' && item.latencia_ms >= 0 ? item.latencia_ms : null;

        let estado: 'APTO' | 'FALLA' | 'LATENCIA ALTA' = 'APTO';
        let detalle = 'OK';
        if (item.alcanzable === false || lat === null) {
          estado = 'FALLA';
          detalle = `Pérdida: ${item.paquetes_loss ?? 100}%`;
        } else if (this.enlace?.umbral_ms && lat > umbral) {
          estado = 'LATENCIA ALTA';
          detalle = `Supera umbral (${umbral} ms)`;
        }

        return {
          id: item.id ?? idx + 1,
          enlace_id: item.metadata?.enlace_id ?? item.enlace_id ?? this.enlaceId,
          fecha_hora: fechaLocal,
          ip_destino: ip,
          latencia_ms: lat,
          estado,
          error_detalle: item.error_detalle ?? detalle
        };
      });

      this.anomalias = [...this.resultados].filter(l => l.estado !== 'APTO').reverse();

      const ipLocal = this.enlace?.extremo_local.ip || '192.168.2.38';
      const ipRemoto = this.enlace?.extremo_remoto.ip || '192.168.2.37';

      const locales = this.resultados.filter(l => l.ip_destino === ipLocal);
      const remotos = this.resultados.filter(l => l.ip_destino === ipRemoto);

      const labels = locales.map(l => l.fecha_hora.split(', ')[1] || l.fecha_hora);
      const dataLocal = locales.map(l => l.latencia_ms);
      const dataRemoto = remotos.map(r => r.latencia_ms);

      this.chartData = {
        labels,
        datasets: [
          {
            label: `Extremo Local (${ipLocal})`,
            data: dataLocal,
            borderColor: '#5dade2',
            backgroundColor: 'rgba(93, 173, 226, 0.2)',
            tension: 0.2,
            spanGaps: false
          },
          {
            label: `Extremo Remoto (${ipRemoto})`,
            data: dataRemoto,
            borderColor: '#E67E22',
            backgroundColor: 'rgba(230, 126, 34, 0.2)',
            tension: 0.2,
            spanGaps: false
          }
        ]
      };
    });
  }

  exportarImagen(): void {
    const sourceCanvas = this.chartRef?.chart?.canvas;
    if (!sourceCanvas) return;

    const exportCanvas = document.createElement('canvas');
    exportCanvas.width = sourceCanvas.width;
    exportCanvas.height = sourceCanvas.height;
    const ctx = exportCanvas.getContext('2d');
    if (!ctx) return;

    const isDark = this.themeService.theme() === 'dark';
    ctx.fillStyle = isDark ? '#111827' : '#ffffff';
    ctx.fillRect(0, 0, exportCanvas.width, exportCanvas.height);
    ctx.drawImage(sourceCanvas, 0, 0);

    const safeId = (this.enlaceId || 'enlace').replace(/[^a-zA-Z0-9_-]/g, '_');
    const link = document.createElement('a');
    link.href = exportCanvas.toDataURL('image/png', 1.0);
    link.download = `monitoreo_${safeId}.png`;
    link.click();
  }

  exportarCSV(): void {
    if (!this.resultados.length) return;
    const header = 'ID,Fecha y Hora,IP Destino,Latencia (ms),Estado,Detalle\n';
    const rows = this.resultados.map(r =>
      `${r.id},"${r.fecha_hora}",${r.ip_destino},${r.latencia_ms ?? ''},"${r.estado}","${r.error_detalle}"`
    ).join('\n');
    const blob = new Blob(['\uFEFF' + header + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const safeId = (this.enlaceId || 'enlace').replace(/[^a-zA-Z0-9_-]/g, '_');
    a.href = url;
    a.download = `monitoreo_${safeId}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  imprimir(): void {
    window.print();
  }
}