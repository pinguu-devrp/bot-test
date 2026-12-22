/**
 * Tipos del portal de emergencias (`/emergencias/`) y sus MDT: adaptador (`mdt/web.ts`) e interfaz
 * (`mdt/app.ts`). Los datos de fichas, matrículas y avisos (`PersonaMdt`, `FichaMdt`, `AvisoCad`…)
 * están en `cad.d.ts`, compartidos. Declaraciones globales (sin import/export): cada parte se
 * empaqueta por separado.
 */

/** Aplicaciones del portal que puede abrir quien ha entrado (las decide el bot por sus roles). */
interface AppsEmergencias {
  cad: boolean;
  /** Entrará al CAD cuando deje de ser solo del staff: el portal lo enseña como «Próximamente». */
  cadProximamente: boolean;
  guardiaCivil: boolean;
  samu: boolean;
  bombers: boolean;
}

/** Coche del registro del concesionario (todos los comprados). */
interface CocheRegistradoMdt {
  matricula: string;
  modelo: string;
  comprado: number;
  enDirecto: boolean;
  dueno: { id: string; nombre: string };
}

/** Una página del registro del concesionario. */
interface RegistroVehiculosMdt {
  total: number;
  pagina: number;
  porPagina: number;
  vehiculos: CocheRegistradoMdt[];
}

/** MDT al que pertenece cada plantilla de informe. */
type AmbitoInformeMdt = 'guardiaCivil' | 'samu' | 'bombers';
type TipoInformeMdt = 'multa' | 'arresto' | 'denuncia' | 'parte' | 'asistencia' | 'intervencion';
/** Pestañas de la Guardia Civil: atestados (multas y arrestos), denuncias (con las órdenes judiciales) e informes (partes). */
type ModuloInformeMdt = 'atestados' | 'denuncias' | 'informes';
/** Validación judicial de un arresto o una denuncia graves. */
type EstadoValidacionMdt = 'pendiente' | 'aprobada' | 'rectificada';

interface EstadoMdt {
  conexion: EstadoConexionCad;
  conSesion: boolean;
  /** Nombre del personaje de quien tiene el portal abierto. */
  nombre: string | null;
  apps: AppsEmergencias;
  /** En qué MDT puede FIRMAR informes (solo su servicio). */
  redactar: Record<AmbitoInformeMdt, boolean>;
  /** Órdenes judiciales: emitirlas y anularlas (jueces y fiscales) y marcarlas como ejecutadas (agentes en servicio). */
  ordenes: { emitir: boolean; ejecutar: boolean };
  /** Puede poner y quitar etiquetas a los ciudadanos (mandos, o empleo mínimo). */
  etiquetar: boolean;
  /** Es juez o fiscal: ve la cola de validación. */
  validar: boolean;
  /** Puede firmar inspecciones de locales (bomberos). */
  inspeccionar: boolean;
  /** Es staff. */
  staff: boolean;
  /** Es Moderación o superior: puede editar y eliminar multas y arrestos desde la ficha. */
  moderarMultas: boolean;
}

/** Informe en una lista (inicio de Informes o ficha de la persona). */
/** Cuerpo de policía que firmó un informe (solo los de policía). */
type CuerpoPolicialMdt = 'GUARDIA_CIVIL' | 'POLICIA_LOCAL';
interface CuerpoInformeMdt {
  clave: CuerpoPolicialMdt;
  /** «GC» o «PL». */
  corto: string;
  nombre: string;
}

interface InformeResumenMdt {
  id: string;
  tipo: TipoInformeMdt;
  numero: number;
  anio: number;
  fecha: number;
  titulo: string;
  autor: string;
  /** Cuerpo que lo firmó (solo informes de policía). */
  cuerpo: CuerpoInformeMdt | null;
  resumen: string;
  /** Estado de la validación judicial, si el informe la necesita. */
  validacion: EstadoValidacionMdt | null;
  /** Anulado por Moderación (el informe sigue, marcado). */
  anulado?: boolean;
}

/** Delito de un arresto o una denuncia: la gravedad sale del catálogo del bot. */
interface DelitoMdt {
  codigo: string;
  gravedad: string;
  articulo: string | null;
  descripcion: string;
  /** Código Penal: sanción económica base o rango (euros), si el artículo fija alguna. */
  capitulo?: number | null;
  importeMin?: number | null;
  importeMax?: number | null;
  /** El importe es por unidad (señal, víctima…). */
  porUnidad?: boolean;
  pena?: 'calabozo' | 'prision' | 'prision_permanente' | null;
  /** Puntos que se retiran del carné. */
  puntos?: number | null;
  /** Con fianza (art. 31). */
  fianza?: boolean;
  /** Artículos a los que este prevalece (no se acumulan con él). */
  prevalece?: string[];
  nota?: string | null;
}

/** Validación judicial de un informe grave. */
interface ValidacionMdt {
  estado: EstadoValidacionMdt;
  /** Gravedad máxima al firmar. */
  gravedad: string;
  revisor: string | null;
  fecha: number | null;
  nota: string | null;
  /** Tipificación corregida por el juez, si la rectificó. */
  rectificado: DelitoMdt[] | null;
}

/** Fila de la cola del juez. */
interface ValidacionPendienteMdt {
  /** Id del informe. */
  id: string;
  tipo: 'arresto' | 'denuncia';
  numero: number;
  anio: number;
  fecha: number;
  titulo: string;
  /** Id del DNI de la persona, si aún existe. */
  personaId: string | null;
  autor: string;
  delitos: DelitoMdt[];
  hechos: string;
  validacion: ValidacionMdt;
}

/** Ficha técnica de un agente de la Guardia Civil (`#/agente/:id`). */
interface AgenteMdt {
  /** Id del DNI del agente. */
  id: string;
  nombre: string;
  documento: string;
  foto: string | null;
  empleo: { clave: string; etiqueta: string } | null;
  tip: string | null;
  especialidades: { clave: string; etiqueta: string }[];
  registrado: boolean;
  servicio: 'en-servicio' | 'fuera-de-servicio';
  indicativo: string | null;
  permisos: string[];
}

/** Datos de un aviso del CAD que rellenan la multa. */
interface AvisoMultaMdt {
  numero: number;
  tipo: string;
  emoji: string;
  lugar: string | null;
  fecha: number;
}

/** Coche registrado a nombre de la persona (selector de la multa). */
interface VehiculoPersonaMdt {
  modelo: string;
  matricula: string;
}

/** Imagen de una orden judicial (base64). */
interface ImagenOrdenMdt {
  mime: 'image/png' | 'image/jpeg' | 'image/webp';
  datos: string;
}

/** Informe completo, ya en texto plano (lo compone el bot). */
interface InformeMdt {
  id: string;
  tipo: TipoInformeMdt;
  numero: number;
  anio: number;
  fecha: number;
  documento: string;
  emoji: string;
  cabecera: string;
  /** Cuerpo que lo firmó (solo informes de policía). */
  cuerpo: CuerpoInformeMdt | null;
  /** Cuándo ocurrieron los hechos, si se sabe. */
  fechaHechos: number | null;
  etiquetaAutor: string;
  autor: string;
  /** Id del DNI del autor, si aún existe: abre su ficha técnica (`#/agente/:id`). */
  autorId: string | null;
  indicativo: string | null;
  etiquetaSujeto: string;
  /** `id` es el de su DNI (para abrir su ficha), si aún existe. */
  sujeto: { id: string | null; nombre: string; documento: string | null } | null;
  aviso: number | null;
  lugar: string | null;
  lineas: { etiqueta: string; valor: string; enlaces: boolean }[];
  multa: { importe: number; estado: 'pendiente' | 'pagada'; pagado: number | null; descuentoHasta: number | null } | null;
  /** Validación judicial (arrestos y denuncias graves), o `null` si no la necesita. */
  validacion: ValidacionMdt | null;
  /** La foto del detenido o la evidencia de Bombers está guardada como archivo (se pide aparte con `fotoInforme`). */
  tieneFoto: boolean;
  /** Anulación por Moderación, o `null` si sigue en vigor. */
  anulado: { motivo: string; fecha: number; condenaQuitada: boolean } | null;
}

interface OpcionInformeMdt {
  value: string;
  label: string;
}

/** Opciones de las listas de los formularios (las manda el bot). */
interface OpcionesInformesMdt {
  reclusiones: OpcionInformeMdt[];
  motivos: OpcionInformeMdt[];
  gravedades: OpcionInformeMdt[];
  consciencias: OpcionInformeMdt[];
  respiraciones: OpcionInformeMdt[];
  pulsos: OpcionInformeMdt[];
  traslados: OpcionInformeMdt[];
  clases: OpcionInformeMdt[];
  /** Clases de parte de la Guardia Civil (servicio, incidencia). */
  clasesParte: OpcionInformeMdt[];
  causas: OpcionInformeMdt[];
  danos: OpcionInformeMdt[];
  /** Webs aceptadas como pruebas de un arresto. */
  webs: string[];
  /** Catálogo de delitos con su gravedad. */
  delitos: DelitoMdt[];
  /** Etiquetas de ciudadano disponibles. */
  etiquetas: { clave: string; etiqueta: string; tono: 'peligro' | 'aviso' | 'info' }[];
  /** Días que se pueden dar en una inspección: lo que vale un «apto» y el plazo para corregir deficiencias. */
  plazosInspeccion: { apto: number[]; deficiencias: number[] };
}

interface InformeCreadoMdt {
  id: string;
  numero: number;
  anio: number;
  /** `true` publicado en Discord, `false` no se pudo, `null` sin canal o aún publicándose. */
  publicado: boolean | null;
  /** Ya estaba firmado (se reenvió el mismo formulario). */
  repetido: boolean;
}

/** Lo que manda el formulario al firmar: lo valida el bot campo a campo. */
type NuevoInformeMdt = { tipo: TipoInformeMdt; id: string } & Record<string, unknown>;

type EventoMdt = { tipo: 'estado'; estado: EstadoMdt } | { tipo: 'error'; mensaje: string } | { tipo: 'expulsado'; motivo: string };

/** API que el adaptador web expone a la interfaz (`window.mdt`). */
interface MdtApi {
  estado(): Promise<EstadoMdt>;
  login(codigo: string): Promise<{ ok: boolean; error?: string }>;
  personas(texto: string): Promise<RespuestaMdt<PersonaMdt[]>>;
  matriculas(texto: string): Promise<RespuestaMdt<MatriculaMdt[]>>;
  /** Guardia Civil: registro de todos los coches comprados (filtro por modelo, matrícula o titular; por páginas). */
  registroVehiculos(texto: string, pagina: number): Promise<RespuestaMdt<RegistroVehiculosMdt>>;
  ficha(id: string): Promise<RespuestaMdt<FichaMdt>>;
  /** Guardia Civil: órdenes judiciales en vigor (o las últimas de todas), emitir una (juez) y cerrarla. */
  ordenes(estado: 'activas' | 'todas'): Promise<RespuestaMdt<OrdenJudicialMdt[]>>;
  crearOrden(datos: { id: string; persona: string; motivo: string; imagen: ImagenOrdenMdt }): Promise<RespuestaMdt<OrdenJudicialMdt>>;
  cerrarOrden(id: string, accion: 'ejecutar' | 'anular', nota: string): Promise<RespuestaMdt<OrdenJudicialMdt>>;
  /** La imagen de una orden, a demanda. */
  imagenOrden(id: string): Promise<RespuestaMdt<ImagenOrdenMdt>>;
  /** Foto del detenido de un arresto (archivo), a demanda. */
  fotoInforme(id: string): Promise<RespuestaMdt<ImagenOrdenMdt>>;
  /** Anula un arresto (Moderación): se queda marcado y se quita su condena. */
  anularInforme(id: string, nota: string): Promise<RespuestaMdt<InformeMdt>>;
  /** Ficha técnica de un agente (por el id de su DNI). */
  agente(id: string): Promise<RespuestaMdt<AgenteMdt>>;
  /** Pone o quita una etiqueta de la ficha de un ciudadano; devuelve las que tiene ahora. */
  etiquetar(persona: string, etiqueta: string, accion: 'poner' | 'quitar'): Promise<RespuestaMdt<EtiquetaCiudadanoMdt[]>>;
  /** Datos de un aviso del CAD (lugar y fecha) para rellenar la multa. */
  aviso(numero: number): Promise<RespuestaMdt<AvisoMultaMdt>>;
  /** Coches registrados a nombre de una persona. */
  vehiculosPersona(persona: string): Promise<RespuestaMdt<VehiculoPersonaMdt[]>>;
  /** Moderación: modifica una multa o arresto y devuelve la ficha actualizada. */
  modificarMulta(datos: {
    id: string;
    importe: number;
    minutos: number;
    reclusion: 'ninguna' | 'calabozo' | 'prision';
    motivo: string;
    nota?: string;
  }): Promise<RespuestaMdt<FichaMdt>>;
  /** Moderación: elimina una multa o arresto y devuelve la ficha actualizada. */
  eliminarMulta(id: string, nota: string): Promise<RespuestaMdt<FichaMdt>>;
  /** Jueces y fiscales: cola de validación judicial y su decisión. */
  validaciones(estado: 'pendientes' | 'resueltas'): Promise<RespuestaMdt<ValidacionPendienteMdt[]>>;
  resolverValidacion(datos: { id: string; decision: 'aprobar' | 'rectificar'; nota: string; delitos?: { codigo: string; articulo: string; descripcion: string }[] }): Promise<RespuestaMdt<{ estado: 'aprobada' | 'rectificada' }>>;
  /** SAMU: buscar pacientes y abrir su ficha (identidad y datos clínicos). */
  pacientes(texto: string): Promise<RespuestaMdt<PersonaMdt[]>>;
  paciente(id: string): Promise<RespuestaMdt<PacienteSamuMdt>>;
  /** SAMU y Bombers: avisos sin cerrar de su servicio. */
  avisos(servicio: 'sanitarios' | 'bomberos'): Promise<RespuestaMdt<AvisoCad[]>>;
  /** Bombers: locales (sin texto, todos), historial de inspecciones de uno y firmar una nueva. */
  locales(texto: string): Promise<RespuestaMdt<LocalMdt[]>>;
  inspecciones(local: string): Promise<RespuestaMdt<InspeccionMdt[]>>;
  crearInspeccion(datos: { id: string; local: string; resultado: ResultadoInspeccionMdt; dias: number; notas: string }): Promise<RespuestaMdt<InspeccionMdt>>;
  /** Informes: opciones de los formularios, listas, un informe y firmar uno nuevo. */
  opciones(): Promise<RespuestaMdt<OpcionesInformesMdt>>;
  informes(ambito: AmbitoInformeMdt, persona: string | null, modulo?: ModuloInformeMdt, cuerpo?: CuerpoPolicialMdt): Promise<RespuestaMdt<InformeResumenMdt[]>>;
  informe(id: string): Promise<RespuestaMdt<InformeMdt>>;
  crearInforme(datos: NuevoInformeMdt): Promise<RespuestaMdt<InformeCreadoMdt>>;
  cerrarSesion(): Promise<void>;
  alEvento(callback: (evento: EventoMdt) => void): void;
}

/** Mensajes entre el MDT y el CAD abiertos en el mismo navegador (`BroadcastChannel`). */
type MensajeMdtCad = { tipo: 'marca'; x: number; z: number; nombre: string } | { tipo: 'marca-recibida' };

interface Window {
  mdt: MdtApi;
}
