import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, tap } from 'rxjs';
import {
  AppConfigResponse,
  ResumenResponse,
  AtencionesResponse,
  AtencionServicio,
  PingResultado,
  ReinicioL2L
} from '../models/tlacuache.models';

@Injectable({ providedIn: 'root' })
export class TlacuacheService {
  private http = inject(HttpClient);
  private baseUrl = '/api/tlacuache/v1';

  private configSubject = new BehaviorSubject<AppConfigResponse | null>(null);
  config$ = this.configSubject.asObservable();

  loadConfig(): Observable<AppConfigResponse> {
    return this.http.get<AppConfigResponse>(`${this.baseUrl}/config`).pipe(
      tap(cfg => this.configSubject.next(cfg))
    );
  }

  getResumen(): Observable<ResumenResponse> {
    return this.http.get<ResumenResponse>(`${this.baseUrl}/resumen`);
  }

  getAtenciones(recursoId: string): Observable<AtencionesResponse> {
    return this.http.get<AtencionesResponse>(`${this.baseUrl}/atenciones/${recursoId}`);
  }

  createAtencion(data: AtencionServicio): Observable<unknown> {
    return this.http.post(`${this.baseUrl}/atenciones`, data);
  }

  updateAtencion(id: number, data: AtencionServicio): Observable<unknown> {
    return this.http.put(`${this.baseUrl}/atenciones/${id}`, data);
  }

  getMonitoreoL2L(enlaceId: string, params: { horas?: number; start?: string; end?: string }): Observable<PingResultado[]> {
    const query = (params.start && params.end)
      ? `?start=${encodeURIComponent(params.start)}&end=${encodeURIComponent(params.end)}`
      : `?horas=${params.horas || 24}`;
    return this.http.get<PingResultado[]>(`${this.baseUrl}/monitoreo/${enlaceId}${query}`);
  }

  getReiniciosL2L(enlaceId: string): Observable<ReinicioL2L[]> {
    return this.http.get<ReinicioL2L[]>(`${this.baseUrl}/reinicios/${enlaceId}`);
  }

  createReinicioL2L(data: ReinicioL2L): Observable<unknown> {
    return this.http.post(`${this.baseUrl}/reinicios`, data);
  }

  updateReinicioL2L(id: number, payload: ReinicioL2L): Observable<unknown> {
    return this.http.put(`${this.baseUrl}/reinicios/${id}`, payload);
  }
}