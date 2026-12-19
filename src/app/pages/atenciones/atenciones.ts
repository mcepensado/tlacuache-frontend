//src/app/pages/atenciones/atenciones.ts
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { TextareaModule } from 'primeng/textarea';
import { SelectModule } from 'primeng/select';
import { TagModule } from 'primeng/tag';
import { MessageModule } from 'primeng/message';
import { TlacuacheService } from '../../services/tlacuache.service';
import { AtencionServicio } from '../../models/tlacuache.models';

@Component({
  selector: 'app-atenciones',
  standalone: true,
  imports: [
    CommonModule, FormsModule, TableModule, ButtonModule, DialogModule,
    InputTextModule, TextareaModule, SelectModule, TagModule, MessageModule
  ],
  styles: [`
    :host {
      --tbl-surface: var(--suite-surface, var(--p-surface-0, #ffffff));
      --tbl-border: var(--suite-border, var(--p-surface-200, #e2e8f0));
      --tbl-border-subtle: var(--suite-border-subtle, var(--p-surface-100, #f1f5f9));
      --tbl-text: var(--suite-text, var(--p-text-color, #0f172a));
      --tbl-muted: var(--suite-text-muted, var(--p-text-muted-color, #64748b));
      --app-accent: var(--app-primary, var(--tlacuache-primary, #1B4F72));
      --app-accent-dark: var(--app-primary-dark, #154360);
    }

    /* Tabla limpia estilo PrimeNG (líneas horizontales, sin cuadrícula cerrada) */
    :host ::ng-deep .suite-table .p-datatable-table {
      border-collapse: collapse;
      background: var(--tbl-surface);
    }
    :host ::ng-deep .suite-table .p-datatable-thead > tr > th {
      background: var(--tbl-surface);
      color: var(--app-accent);
      font-weight: 600;
      font-size: 0.88rem;
      padding: 0.9rem 1.05rem;
      border: none;
      border-bottom: 1px solid var(--tbl-border);
      white-space: nowrap;
    }
    :host ::ng-deep .suite-table .p-datatable-tbody > tr {
      background: var(--tbl-surface);
      transition: background-color 0.15s ease;
    }
    :host ::ng-deep .suite-table .p-datatable-tbody > tr:hover {
      background: color-mix(in srgb, var(--app-accent) 6%, var(--tbl-surface));
    }
    :host ::ng-deep .suite-table .p-datatable-tbody > tr > td {
      padding: 0.85rem 1.05rem;
      border: none;
      border-bottom: 1px solid var(--tbl-border-subtle);
      color: var(--tbl-text);
      vertical-align: middle;
    }
    :host ::ng-deep .suite-table .p-datatable-paginator-bottom {
      background: var(--tbl-surface);
      border: none;
      border-top: 1px solid var(--tbl-border);
      padding: 0.65rem 1rem;
    }

    .cell-main {
      font-weight: 600;
      color: var(--tbl-text);
      line-height: 1.3;
    }
    .cell-sub {
      font-size: 0.8rem;
      color: var(--tbl-muted);
      line-height: 1.25;
      margin-top: 0.15rem;
    }

    /* Diálogo compatible con claro/oscuro */
    :host ::ng-deep .p-dialog {
      background: var(--tbl-surface);
      color: var(--tbl-text);
      border-radius: 12px;
      border: 1px solid var(--tbl-border);
      box-shadow: 0 24px 48px rgba(0, 0, 0, 0.55);
      max-height: 90vh;
      display: flex;
      flex-direction: column;
      overflow: visible; /* evita recortar el foco/sombra del modal */
    }

    :host ::ng-deep .p-dialog .p-dialog-header {
      border-top-left-radius: 12px;
      border-top-right-radius: 12px;
    }

    :host ::ng-deep .p-dialog .p-dialog-content {
      overflow-y: auto;
      flex: 1 1 auto;
    }

    :host ::ng-deep .p-dialog .p-dialog-footer {
      border-bottom-left-radius: 12px;
      border-bottom-right-radius: 12px;
    }

    :host ::ng-deep .p-dialog .p-dialog-title {
      font-size: 1.25rem;
      font-weight: 700;
      color: var(--tbl-text);
    }

    :root[data-theme="dark"] .form-field input[type="datetime-local"]::-webkit-calendar-picker-indicator {
      filter: invert(0.85);
      opacity: 0.85;
      cursor: pointer;
    }

    .form-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 1rem 1.15rem;
    }
    .form-field {
      display: flex;
      flex-direction: column;
      gap: 0.4rem;
    }
    .form-field-full {
      grid-column: 1 / -1;
    }
    .form-field label {
      font-weight: 600;
      font-size: 0.9rem;
      color: var(--tbl-muted);
    }
    .form-field input,
    .form-field textarea {
      width: 100%;
      min-height: 2.65rem;
      box-sizing: border-box;
      border: 1px solid var(--tbl-border);
      border-radius: 8px;
      padding: 0.55rem 0.75rem;
      background-color: var(--tbl-surface);
      color: var(--tbl-text);
      font-size: 0.95rem;
    }
    .form-field input[type="datetime-local"] {
      color-scheme: light dark;
    }
    .form-field input:focus,
    .form-field textarea:focus {
      outline: none;
      border-color: var(--app-accent);
      box-shadow: 0 0 0 3px color-mix(in srgb, var(--app-accent) 18%, transparent);
    }
    :host ::ng-deep .form-field .p-select {
      width: 100%;
      min-height: 2.65rem;
      display: flex;
      align-items: center;
      background-color: var(--tbl-surface);
      border: 1px solid var(--tbl-border);
      border-radius: 8px;
      color: var(--tbl-text);
    }
    :host ::ng-deep .form-field .p-select .p-select-label {
      color: var(--tbl-text);
      padding: 0.55rem 0.75rem;
      font-size: 0.95rem;
    }

    /* Botones alineados al acento de la app */
    :host ::ng-deep button.p-button.suite-btn-cancel {
      display: inline-flex;
      align-items: center;
      gap: 0.45rem;
      background-color: var(--tbl-border-subtle);
      color: var(--tbl-text);
      border: 1px solid var(--tbl-border);
      border-radius: 8px;
      padding: 0.55rem 1.1rem;
      font-weight: 600;
    }
    :host ::ng-deep button.p-button.suite-btn-cancel:hover:not(:disabled) {
      filter: brightness(0.97);
    }
    :host ::ng-deep button.p-button.suite-btn-save,
    :host ::ng-deep button.p-button.suite-btn-primary {
      display: inline-flex;
      align-items: center;
      gap: 0.45rem;
      background-color: var(--app-accent);
      color: #ffffff;
      border: 1px solid var(--app-accent);
      border-radius: 8px;
      padding: 0.55rem 1.15rem;
      font-weight: 600;
    }
    :host ::ng-deep button.p-button.suite-btn-save:hover:not(:disabled),
    :host ::ng-deep button.p-button.suite-btn-primary:hover:not(:disabled) {
      background-color: var(--app-accent-dark);
      border-color: var(--app-accent-dark);
    }
    :host ::ng-deep button.p-button.suite-btn-secondary {
      display: inline-flex;
      align-items: center;
      gap: 0.45rem;
      background-color: var(--tbl-surface);
      color: var(--app-primary-text, var(--app-accent));
      border: 1px solid var(--app-primary-text, var(--app-accent));
      border-radius: 8px;
      padding: 0.5rem 1rem;
      font-weight: 600;
    }
    :host ::ng-deep button.p-button.suite-btn-secondary:hover:not(:disabled) {
      background-color: color-mix(in srgb, var(--app-accent) 8%, var(--tbl-surface));
    }
    :host ::ng-deep button.p-button.suite-btn-primary:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
    @media (max-width: 640px) {
      .form-grid {
        grid-template-columns: 1fr;
      }
    }
    
    :host ::ng-deep input[type="datetime-local"] {
      color-scheme: light;
    }

        :host ::ng-deep input[type="datetime-local"] {
      color-scheme: light;
    }

    :host ::ng-deep input[type="datetime-local"]::-webkit-calendar-picker-indicator {
      cursor: pointer;
      opacity: 0.8;
      transition: opacity 0.15s ease, filter 0.15s ease;
    }

    :host ::ng-deep input[type="datetime-local"]::-webkit-calendar-picker-indicator:hover {
      opacity: 1;
    }

    :host-context([data-theme="dark"]) ::ng-deep input[type="datetime-local"] {
      color-scheme: dark;
    }

    :host-context([data-theme="dark"]) ::ng-deep input[type="datetime-local"]::-webkit-calendar-picker-indicator {
      filter: invert(1) brightness(1.1);
      opacity: 0.9;
    }
  `],
  template: `
    <div class="p-4">
      <div class="flex flex-wrap justify-content-between align-items-center mb-3 gap-2">
        <div>
          <h2 class="m-0 text-2xl font-bold" style="color: var(--app-primary-text, var(--app-primary, var(--tlacuache-primary)))">
            Atenciones a Servicio: {{ nombreRecurso }}
          </h2>
          <p class="m-0 text-color-secondary">
            Seguimiento de reportes ante centro de atención del proveedor ({{ tipoRecurso }})
          </p>
        </div>

        <div style="display: flex; gap: 0.6rem; align-items: center; flex-wrap: wrap;" class="no-print">
          <button
            pButton
            type="button"
            label="Exportar"
            icon="pi pi-download"
            class="suite-btn-secondary"
            [disabled]="!atenciones.length"
            (click)="exportarCSV()">
          </button>
          <button
            pButton
            type="button"
            label="Imprimir"
            icon="pi pi-print"
            class="suite-btn-secondary"
            (click)="imprimir()">
          </button>
          <button
            pButton
            type="button"
            label="Nuevo Incidente"
            icon="pi pi-plus"
            class="suite-btn-primary"
            [disabled]="!puedeCrearNuevo"
            (click)="abrirNuevo()">
          </button>
        </div>
      </div>

      <p-message
        *ngIf="!puedeCrearNuevo"
        severity="warn"
        styleClass="w-full mb-3"
        text="Existe un incidente activo (no Resuelto ni Cancelado) para este servicio. Debe cerrarlo antes de registrar uno nuevo.">
      </p-message>

      <p-table
        [value]="atenciones"
        [paginator]="true"
        [rows]="10"
        dataKey="id"
        styleClass="suite-table border-round-xl overflow-hidden shadow-1">
        <ng-template pTemplate="header">
          <tr>
            <th>Fecha</th>
            <th>Reporte</th>
            <th>Interrupción</th>
            <th>Restablecimiento</th>
            <th>Tiempo total</th>
            <th>Observaciones (Técnico)</th>
            <th>Notas (Población INEEL)</th>
            <th>Status</th>
            <th class="no-print text-right">Acciones</th>
          </tr>
        </ng-template>
        <ng-template pTemplate="body" let-item>
          <tr>
            <td style="white-space: nowrap;">
              <div class="cell-main">{{ item.fecha | date:'dd/MM/yyyy' }}</div>
              <div class="cell-sub">{{ item.fecha | date:'HH:mm' }}</div>
            </td>
            <td class="cell-main" style="white-space: nowrap;">{{ item.reporte }}</td>
            <td style="white-space: nowrap;">{{ item.interrupcion | date:'dd/MM/yyyy HH:mm' }}</td>
            <td style="white-space: nowrap;">
              <span *ngIf="item.restablecimiento; else enCurso">
                {{ item.restablecimiento | date:'dd/MM/yyyy HH:mm' }}
              </span>
              <ng-template #enCurso>
                <span class="cell-sub">En curso...</span>
              </ng-template>
            </td>
            <td class="font-semibold" style="white-space: nowrap;">{{ item.tiempo_total_interrupcion }}</td>
            <td>{{ item.observaciones }}</td>
            <td>{{ item.notas }}</td>
            <td style="white-space: nowrap;">
              <p-tag [value]="item.status" [severity]="getSeverity(item.status)"></p-tag>
            </td>
            <td class="no-print text-right" style="white-space: nowrap;">
              <button pButton icon="pi pi-pencil" [text]="true" size="small" (click)="abrirEditar(item)" title="Actualizar seguimiento"></button>
            </td>
          </tr>
        </ng-template>
        <ng-template pTemplate="emptymessage">
          <tr>
            <td colspan="9" class="text-center p-4">No hay atenciones registradas para este recurso.</td>
          </tr>
        </ng-template>
      </p-table>

      <p-dialog
        [(visible)]="modalVisible"
        [header]="editando ? 'Actualizar Atención' : 'Registrar Nuevo Incidente'"
        [modal]="true"
        [draggable]="false"
        [resizable]="false"
        [style]="{ width: '640px', maxWidth: '95vw' }">

        <div class="form-grid">
          <div class="form-field form-field-full">
            <label for="reporte">Número de Reporte *</label>
            <input id="reporte" pInputText [(ngModel)]="form.reporte" placeholder="Ej. INC-2026-0045" />
          </div>

          <div class="form-field">
            <label for="fechaReporte">Fecha del Reporte *</label>
            <input id="fechaReporte" type="datetime-local" [(ngModel)]="fechaReporteLocal" />
          </div>

          <div class="form-field">
            <label for="status">Status *</label>
            <p-select inputId="status" [options]="estados" [(ngModel)]="form.status" appendTo="body"></p-select>
          </div>

          <div class="form-field">
            <label for="interrupcion">Inicio de Interrupción *</label>
            <input id="interrupcion" type="datetime-local" [(ngModel)]="interrupcionLocal" />
          </div>

          <div class="form-field">
            <label for="restablecimiento">Restablecimiento (Opcional)</label>
            <input id="restablecimiento" type="datetime-local" [(ngModel)]="restablecimientoLocal" />
          </div>

          <div class="form-field form-field-full">
            <label for="observaciones">Observaciones (Detalles técnico-administrativos para soporte)</label>
            <textarea id="observaciones" pTextarea rows="3" [(ngModel)]="form.observaciones" placeholder="Detalles técnicos del incidente o seguimiento con el proveedor"></textarea>
          </div>

          <div class="form-field form-field-full">
            <label for="notas">Notas (Información general para la población del Instituto)</label>
            <textarea id="notas" pTextarea rows="2" [(ngModel)]="form.notas" placeholder="Si se deja vacío, se guardará: Registro del incidente"></textarea>
          </div>

          <div class="form-field form-field-full" *ngIf="!editando">
            <label for="creadoPor">Registrado por</label>
            <input id="creadoPor" pInputText [(ngModel)]="form.creado_por" placeholder="Nombre del ingeniero de soporte" />
          </div>
        </div>

        <p-message *ngIf="errorMsg" severity="error" styleClass="w-full mt-3" [text]="errorMsg"></p-message>

        <ng-template pTemplate="footer">
          <div style="display: flex; justify-content: flex-end; gap: 0.6rem; width: 100%;">
            <button
              pButton
              type="button"
              label="Cancelar"
              icon="pi pi-times"
              class="suite-btn-cancel"
              (click)="modalVisible = false">
            </button>
            <button
              pButton
              type="button"
              label="Guardar"
              icon="pi pi-check"
              class="suite-btn-save"
              (click)="guardar()">
            </button>
          </div>
        </ng-template>
      </p-dialog>
    </div>
  `
})
export class AtencionesComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private service = inject(TlacuacheService);

  tipoRecurso: 'INTERNET' | 'L2L' = 'INTERNET';
  recursoId = '';
  nombreRecurso = '';
  atenciones: AtencionServicio[] = [];
  puedeCrearNuevo = true;

  modalVisible = false;
  editando = false;
  errorMsg = '';
  fechaReporteLocal = '';
  interrupcionLocal = '';
  restablecimientoLocal = '';

  estados = ['Abierto', 'En Proceso', 'En Validación', 'Resuelto', 'Cancelado'];
  form: AtencionServicio = this.resetForm();

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.tipoRecurso = (params.get('tipo') as 'INTERNET' | 'L2L') || 'INTERNET';
      this.recursoId = params.get('recursoId') || '';
      this.resolverNombreRecurso();
      this.cargarDatos();
    });
  }

  private toDatetimeLocalValue(date: Date): string {
    const offsetMs = date.getTimezoneOffset() * 60 * 1000;
    return new Date(date.getTime() - offsetMs).toISOString().slice(0, 16);
  }

  resolverNombreRecurso(): void {
    this.service.config$.subscribe(cfg => {
      if (!cfg) return;
      if (this.tipoRecurso === 'INTERNET') {
        const found = cfg.servicios_internet.find(s => s.id === this.recursoId);
        this.nombreRecurso = found ? found.nombre : this.recursoId;
      } else {
        const found = cfg.enlaces_l2l.find(l => l.id === this.recursoId);
        this.nombreRecurso = found ? found.nombre : this.recursoId;
      }
    });
  }

  cargarDatos(): void {
    this.service.getAtenciones(this.recursoId).subscribe(res => {
      this.atenciones = res.atenciones || [];
      this.puedeCrearNuevo = res.puede_crear_nuevo;
    });
  }

  resetForm(): AtencionServicio {
    const nowIso = new Date().toISOString();
    return {
      tipo_recurso: this.tipoRecurso,
      recurso_id: this.recursoId,
      fecha: nowIso,
      reporte: '',
      interrupcion: nowIso,
      restablecimiento: null,
      observaciones: '',
      notas: '',
      status: 'Abierto',
      creado_por: ''
    };
  }

  abrirNuevo(): void {
    this.editando = false;
    this.errorMsg = '';
    this.form = this.resetForm();
    const ahora = this.toDatetimeLocalValue(new Date());
    this.fechaReporteLocal = ahora;
    this.interrupcionLocal = ahora;
    this.restablecimientoLocal = '';
    this.modalVisible = true;
  }

  abrirEditar(item: AtencionServicio): void {
    this.editando = true;
    this.errorMsg = '';
    this.form = { ...item };
    this.fechaReporteLocal = item.fecha ? this.toDatetimeLocalValue(new Date(item.fecha)) : this.toDatetimeLocalValue(new Date());
    this.interrupcionLocal = item.interrupcion ? this.toDatetimeLocalValue(new Date(item.interrupcion)) : '';
    this.restablecimientoLocal = item.restablecimiento ? this.toDatetimeLocalValue(new Date(item.restablecimiento)) : '';
    this.modalVisible = true;
  }

  guardar(): void {
    this.errorMsg = '';

    if (!this.form.reporte?.trim() || !this.fechaReporteLocal || !this.interrupcionLocal) {
      this.errorMsg = 'El número de reporte, la fecha del reporte y el inicio de interrupción son obligatorios.';
      return;
    }

    const dReporte = new Date(this.fechaReporteLocal);
    const dInterrupcion = new Date(this.interrupcionLocal);

    if (isNaN(dReporte.getTime()) || isNaN(dInterrupcion.getTime())) {
      this.errorMsg = 'Las fechas capturadas no son válidas.';
      return;
    }

    if (dInterrupcion.getTime() > dReporte.getTime()) {
      this.errorMsg = 'La fecha de interrupción debe ser previa o igual a la fecha del reporte.';
      return;
    }

    let restablecimientoIso: string | null = null;
    if (this.restablecimientoLocal) {
      const dRestablecimiento = new Date(this.restablecimientoLocal);
      if (isNaN(dRestablecimiento.getTime())) {
        this.errorMsg = 'La fecha de restablecimiento no es válida.';
        return;
      }
      if (dRestablecimiento.getTime() <= dInterrupcion.getTime()) {
        this.errorMsg = 'La fecha de restablecimiento debe ser posterior a la fecha de interrupción.';
        return;
      }
      restablecimientoIso = dRestablecimiento.toISOString();
    }

    this.form.reporte = this.form.reporte.trim();
    this.form.fecha = dReporte.toISOString();
    this.form.interrupcion = dInterrupcion.toISOString();
    this.form.restablecimiento = restablecimientoIso;
    this.form.notas = this.form.notas?.trim() ? this.form.notas.trim() : 'Registro del incidente';

    if (this.editando && this.form.id) {
      this.service.updateAtencion(this.form.id, this.form).subscribe({
        next: () => { this.modalVisible = false; this.cargarDatos(); },
        error: (err) => this.errorMsg = err.error?.error || 'Error al actualizar el registro'
      });
    } else {
      this.service.createAtencion(this.form).subscribe({
        next: () => { this.modalVisible = false; this.cargarDatos(); },
        error: (err) => this.errorMsg = err.error?.error || 'Error al crear el registro'
      });
    }
  }

  getSeverity(status: string): 'success' | 'secondary' | 'info' | 'warn' | 'danger' | 'contrast' {
    switch (status) {
      case 'Resuelto':
        return 'success';
      case 'Cancelado':
        return 'secondary';
      case 'En Proceso':
      case 'En Validación':
      case 'Pendiente':
        return 'warn';
      case 'Abierto':
      case 'Crítico':
        return 'danger';
      default:
        return 'info';
    }
  }

  exportarCSV(): void {
    if (!this.atenciones.length) return;

    const escapeCsv = (val: unknown): string => {
      const str = val === null || val === undefined ? '' : String(val);
      return `"${str.replace(/"/g, '""')}"`;
    };

    const formatFecha = (iso: string | null | undefined): string => {
      if (!iso) return '';
      const d = new Date(iso);
      return isNaN(d.getTime()) ? String(iso) : d.toLocaleString('es-MX', { hour12: false });
    };

    const headers = [
      'Fecha',
      'Reporte',
      'Interrupcion',
      'Restablecimiento',
      'Tiempo total',
      'Observaciones (Tecnico)',
      'Notas (Poblacion INEEL)',
      'Status'
    ].map(escapeCsv).join(',');

    const rows = this.atenciones.map(item => [
      formatFecha(item.fecha),
      item.reporte,
      formatFecha(item.interrupcion),
      item.restablecimiento ? formatFecha(item.restablecimiento) : 'En curso...',
      item.tiempo_total_interrupcion ?? '',
      item.observaciones ?? '',
      item.notas ?? '',
      item.status ?? ''
    ].map(escapeCsv).join(','));

    const csvContent = '\uFEFF' + [headers, ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const safeId = (this.recursoId || 'recurso').replace(/[^a-zA-Z0-9_-]/g, '_');
    a.href = url;
    a.download = `atenciones_${safeId}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  imprimir(): void {
    window.print();
  }
}