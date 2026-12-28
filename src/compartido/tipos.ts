// Contrato entre carros y pistas. Cambiarlo exige autorizacion de las dos personas.
import type * as THREE from 'three';
import type RAPIER from '@dimforge/rapier3d-compat';
import { definirComponente, type Entidad, type Registro } from './ecs';

export interface Contexto {
  escena: THREE.Scene;
  camara: THREE.PerspectiveCamera;
  mundo: RAPIER.World;
  registro: Registro<Eventos>;
}

export interface Vector {
  x: number;
  y: number;
  z: number;
}

/** Rumbo en radianes: 0 mira al norte (-Z) y crece en sentido antihorario visto desde arriba. */
export interface Salida {
  posicion: Vector;
  rumbo: number;
}

/** Un sistema recorre entidades y aplica una sola regla. */
export type Sistema = (ctx: Contexto, dt: number) => void;

/** `fisica` corre antes de cada paso de 1/60 s. `vista`, una vez por cuadro dibujado. */
export interface Sistemas {
  fisica: Sistema[];
  vista: Sistema[];
}

// ---------- Eventos y componentes compartidos ----------

export interface Eventos {
  golpe: { entidad: Entidad; cambioMs: number; punto: Vector };
  /** Lo emiten los controles o la pista; main.ts responde con reiniciar. */
  pedirReinicio: null;
  reiniciar: { salida: Salida };
  meta: { tiempoS: number };
}

/** Marca la entidad que maneja el jugador. */
export const Jugador = definirComponente<true>('jugador');
export const Posicion = definirComponente<Vector>('posicion');
export const VelocidadKmh = definirComponente<number>('velocidadKmh');
/** De 0 a 100. */
export const Danio = definirComponente<number>('danio');

// ---------- Carros ----------

export type Nivel = 1 | 2 | 3;
export type Rin = 'rin1' | 'rin2' | 'rin3';

export interface DatosCarro {
  id: string;
  nombreVisible: string;
  masaKg: number;
  potenciaHp: number;
  velocidadMaxKmh: number;
  traccion: 'delantera' | 'trasera' | 'total';
  entreEjesM: number;
  radioRuedaM: number;
  largoM: number;
  anchoM: number;
  altoM: number;
}

export interface ConfigCarro {
  carroId: string;
  motor: Nivel;
  frenos: Nivel;
  suspension: Nivel;
  rin: Rin;
  color: string;
}

export type CrearCarro = (ctx: Contexto, config: ConfigCarro, salida: Salida) => Promise<Entidad>;
export type QuitarCarro = (ctx: Contexto, carro: Entidad) => void;
export type AbrirGaraje = () => Promise<ConfigCarro>;

// ---------- Pistas ----------

export interface DatosPista {
  id: string;
  nombreVisible: string;
  /** Eje de la via, en metros, un punto cada 5 m. */
  puntos: Vector[];
  carrilesPorSentido: number;
  unSoloSentido: boolean;
  ladoVacio: 'izquierda' | 'derecha';
}

export type CrearPista = (ctx: Contexto, pistaId: string) => Promise<Salida>;
export type QuitarPista = (ctx: Contexto) => void;
