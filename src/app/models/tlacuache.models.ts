export interface ServicioInternet {
  id: string;
  nombre: string;
  proveedor: string;
  numero_cuenta: string;
  telefono_soporte: string;
  ancho_banda: string;
  activo: boolean;
}

export interface ExtremoL2L {
  nombre: string;
  ip: string;
}

export interface EnlaceL2L {
  id: string;
  nombre: string;
  proveedor: string;
  identificador_enlace: string;
  telefono_soporte: string;
  extremo_local: ExtremoL2L;
  extremo_remoto: ExtremoL2L;
  umbral_ms: number;
  intervalo_ping_segundos: number;
  activo: boolean;
}

export interface AppConfigResponse {
  app: {
    name: string;
    subtitle: string;
    theme_primary_color: string;
  };
  servicios_internet: ServicioInternet[];
  enlaces_l2l: EnlaceL2L[];
}

export interface ResumenResponse {
  total_servicios_internet: number;
  total_enlaces_l2l: number;
  incidentes_activos: number;
  incidentes_resueltos_mes: number;
  reinicios_l2l_mes: number;
}

export interface AtencionServicio {
  id?: number;
  tipo_recurso: 'INTERNET' | 'L2L';
  recurso_id: string;
  fecha: string;
  reporte: string;
  interrupcion: string;
  restablecimiento: string | null;
  minutos_interrupcion?: number;
  tiempo_total_interrupcion?: string;
  observaciones: string;
  notas: string;
  status: 'Abierto' | 'En Proceso' | 'En Validación' | 'Resuelto' | 'Cancelado';
  creado_por: string;
}

export interface AtencionesResponse {
  puede_crear_nuevo: boolean;
  atenciones: AtencionServicio[];
}

export interface PingResultado {
  id: number;
  enlace_id: string;
  fecha_hora: string;
  ip_destino: string;
  latencia_ms: number | null;
  estado: 'APTO' | 'FALLA' | 'LATENCIA ALTA';
  error_detalle: string;
}

export interface ReinicioL2L {
  id?: number;
  enlace_id: string;
  fecha_intento: string;
  reportado_por: string;
  centro_atencion: string;
  recupero_servicio: boolean;
  comentarios_adicionales: string;
  registrado_por: string;
}