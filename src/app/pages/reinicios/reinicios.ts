// src/app/pages/reinicios/reinicios.ts
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { TextareaModule } from 'primeng/textarea';
import { CheckboxModule } from 'primeng/checkbox';
import { TagModule } from 'primeng/tag';
import { TlacuacheService } from '../../services/tlacuache.service';
import { ReinicioL2L } from '../../models/tlacuache.models';

@Component({
  selector: 'app-reinicios',
  standalone: true,
  imports: [
    CommonModule, FormsModule, TableModule, ButtonModule, DialogModule,
    InputTextModule, TextareaModule, CheckboxModule, TagModule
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
      padding: 0.9rem 1.1rem;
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
      padding: 0.85rem 1.1rem;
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

    .form-stack {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }
    .form-field {
      display: flex;
      flex-direction: column;
      gap: 0.4rem;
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
    .checkbox-row {
      display: flex;
      align-items: center;
      gap: 0.6rem;
      padding: 0.25rem 0;
    }
    .checkbox-row label {
      font-weight: 600;
      font-size: 0.92rem;
      color: var(--tbl-text);
      cursor: pointer;
    }

    /* Botones alineados al acento de la app */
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
    :host ::ng-deep button.p-button.suite-btn-primary,
    :host ::ng-deep button.p-button.suite-btn-save {
      display: inline-flex;
      align-items: center;
      gap: 0.45rem;
      background-color: var(--app-accent);
      color: #ffffff;
      border: 1px solid var(--app-accent);
      border-radius: 8px;
      padding: 0.5rem 1.05rem;
      font-weight: 600;
    }
    :host ::ng-deep button.p-button.suite-btn-primary:hover:not(:disabled),
    :host ::ng-deep button.p-button.suite-btn-save:hover:not(:disabled) {
            background-color: var(--app-accent-dark);
            border-color: var(--app-accent-dark);
          }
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
            Reinicios a Enlace L2L: {{ nombreEnlace }}
          </h2>
          <p class="m-0 text-color-secondary">
            Bitácora de intentos de desbloqueo reiniciando el equipo en el lado del Instituto
          </p>
        </div>

        <div style="display: flex; gap: 0.6rem; align-items: center;" class="no-print">
          <button
            pButton
            type="button"
            label="Imprimir Bitácora"
            icon="pi pi-print"
            class="suite-btn-secondary"
            (click)="imprimir()">
          </button>
          <button
            pButton
            type="button"
            label="Registrar Reinicio"
            icon="pi pi-refresh"
            class="suite-btn-primary"
            (click)="abrirNuevo()">
          </button>
        </div>
      </div>

      <p-table
        [value]="reinicios"
        dataKey="id"
        [paginator]="true"
        [rows]="10"
        styleClass="suite-table border-round-xl overflow-hidden shadow-1">
        <ng-template pTemplate="header">
          <tr>
            <th>Fecha y Hora del Intento</th>
            <th>Reportado por</th>
            <th>Centro de Atención</th>
            <th>¿Recuperó el Servicio?</th>
            <th>Comentarios Adicionales</th>
            <th class="text-right">Acciones</th>
          </tr>
        </ng-template>
        <ng-template pTemplate="body" let-r>
          <tr>
            <td style="white-space: nowrap;">
              <div class="cell-main">{{ r.fecha_intento | date:'dd/MM/yyyy' }}</div>
              <div class="cell-sub">{{ r.fecha_intento | date:'HH:mm:ss' }}</div>
            </td>
            <td class="cell-main">{{ r.reportado_por }}</td>
            <td>{{ r.centro_atencion }}</td>
            <td style="white-space: nowrap;">
              <p-tag
                [value]="r.recupero_servicio ? 'SÍ RECUPERÓ' : 'NO RECUPERÓ'"
                [severity]="r.recupero_servicio ? 'success' : 'danger'">
              </p-tag>
            </td>
            <td>{{ r.comentarios_adicionales }}</td>
            <td class="no-print text-right" style="white-space: nowrap;">
              <button pButton icon="pi pi-pencil" [text]="true" size="small" (click)="abrirEditar(r)" title="Editar registro"></button>
            </td>
          </tr>
        </ng-template>
        <ng-template pTemplate="emptymessage">
          <tr>
            <td colspan="6" class="text-center p-4">No existen registros de reinicios para este enlace L2L.</td>
          </tr>
        </ng-template>
      </p-table>

      <p-dialog
        [(visible)]="modalVisible"
        [header]="editando ? 'Editar Intento de Reinicio L2L' : 'Registrar Intento de Desbloqueo (Reinicio L2L)'"
        [modal]="true"
        [draggable]="false"
        [resizable]="false"
        [style]="{ width: '540px', maxWidth: '95vw' }">

        <div class="form-stack">
          <div class="form-field">
            <label for="fechaIntento">Estampa de Tiempo del Intento *</label>
            <input id="fechaIntento" type="datetime-local" [(ngModel)]="fechaIntentoLocal" />
          </div>

          <div class="form-field">
            <label for="reportadoPor">Persona que reportó el problema *</label>
            <input id="reportadoPor" pInputText [(ngModel)]="form.reportado_por" placeholder="Nombre de quien reportó la falla" />
          </div>

          <div class="form-field">
            <label for="centroAtencion">Centro de Atención donde se reportó *</label>
            <input id="centroAtencion" pInputText [(ngModel)]="form.centro_atencion" placeholder="Ej. Mesa de Ayuda INEEL / NOC Proveedor" />
          </div>

          <div class="checkbox-row">
            <p-checkbox [(ngModel)]="form.recupero_servicio" [binary]="true" inputId="recup"></p-checkbox>
            <label for="recup">El reseteo del equipo recuperó el servicio</label>
          </div>

          <div class="form-field">
            <label for="comentarios">Comentarios adicionales</label>
            <textarea id="comentarios" pTextarea rows="2" [(ngModel)]="form.comentarios_adicionales" placeholder="Observaciones del reinicio o estado posterior del enlace"></textarea>
          </div>
        </div>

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
              label="Guardar Registro"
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
export class ReiniciosComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private service = inject(TlacuacheService);

  enlaceId = '';
  nombreEnlace = '';
  reinicios: ReinicioL2L[] = [];
  modalVisible = false;
  editando = false;
  fechaIntentoLocal = '';
  form: ReinicioL2L = this.resetForm();

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.enlaceId = params.get('enlaceId') || '';
      this.service.config$.subscribe(cfg => {
        const found = cfg?.enlaces_l2l.find(e => e.id === this.enlaceId);
        this.nombreEnlace = found ? found.nombre : this.enlaceId;
      });
      this.cargarDatos();
    });
  }

  private toDatetimeLocalValue(date: Date): string {
    const offsetMs = date.getTimezoneOffset() * 60 * 1000;
    return new Date(date.getTime() - offsetMs).toISOString().slice(0, 16);
  }

  cargarDatos(): void {
    this.service.getReiniciosL2L(this.enlaceId).subscribe(res => this.reinicios = res || []);
  }

  resetForm(): ReinicioL2L {
    const nowIso = new Date().toISOString();
    return {
      enlace_id: this.enlaceId,
      fecha_intento: nowIso,
      reportado_por: '',
      centro_atencion: '',
      recupero_servicio: false,
      comentarios_adicionales: '',
      registrado_por: ''
    };
  }

  abrirNuevo(): void {
    this.editando = false;
    this.form = this.resetForm();
    this.fechaIntentoLocal = this.toDatetimeLocalValue(new Date());
    this.modalVisible = true;
  }

  abrirEditar(item: ReinicioL2L): void {
    this.editando = true;
    this.form = { ...item };
    this.fechaIntentoLocal = item.fecha_intento
      ? this.toDatetimeLocalValue(new Date(item.fecha_intento))
      : this.toDatetimeLocalValue(new Date());
    this.modalVisible = true;
  }

  guardar(): void {
    if (!this.form.reportado_por?.trim() || !this.form.centro_atencion?.trim()) return;
    this.form.reportado_por = this.form.reportado_por.trim();
    this.form.centro_atencion = this.form.centro_atencion.trim();
    this.form.enlace_id = this.enlaceId;
    this.form.fecha_intento = this.fechaIntentoLocal
      ? new Date(this.fechaIntentoLocal).toISOString()
      : new Date().toISOString();

    const peticion$ = (this.editando && this.form.id)
      ? this.service.updateReinicioL2L(this.form.id, this.form)
      : this.service.createReinicioL2L(this.form);

    peticion$.subscribe({
      next: () => {
        this.modalVisible = false;
        this.editando = false;
        this.cargarDatos();
      },
      error: (err) => {
        console.error('Error guardando reinicio L2L:', err);
      }
    });
  }

  imprimir(): void {
    window.print();
  }
}