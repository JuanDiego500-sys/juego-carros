// ECS minimo: entidades con datos, sistemas con logica y eventos. Sin librerias.
export type Entidad = number;

/** Llave con tipo de un componente. Los componentes solo guardan datos. */
export interface Componente<T> {
  readonly nombre: string;
  readonly _tipo?: T;
}

export function definirComponente<T>(nombre: string): Componente<T> {
  return { nombre };
}

export class Registro<Eventos extends object> {
  private siguiente: Entidad = 1;
  private tablas = new Map<string, Map<Entidad, unknown>>();
  private oyentes = new Map<keyof Eventos, Set<(dato: never) => void>>();

  crear(): Entidad {
    return this.siguiente++;
  }

  destruir(e: Entidad): void {
    for (const tabla of this.tablas.values()) tabla.delete(e);
  }

  poner<T>(e: Entidad, c: Componente<T>, dato: T): void {
    let tabla = this.tablas.get(c.nombre);
    if (!tabla) this.tablas.set(c.nombre, (tabla = new Map()));
    tabla.set(e, dato);
  }

  leer<T>(e: Entidad, c: Componente<T>): T | undefined {
    return this.tablas.get(c.nombre)?.get(e) as T | undefined;
  }

  /** Entidades que tienen todos los componentes pedidos. */
  con(primero: Componente<unknown>, ...otros: Componente<unknown>[]): Entidad[] {
    const base = [...(this.tablas.get(primero.nombre)?.keys() ?? [])];
    return base.filter((e) => otros.every((c) => this.tablas.get(c.nombre)?.has(e)));
  }

  /** Devuelve una funcion para dejar de escuchar. */
  escuchar<K extends keyof Eventos>(tipo: K, fn: (dato: Eventos[K]) => void): () => void {
    let grupo = this.oyentes.get(tipo);
    if (!grupo) this.oyentes.set(tipo, (grupo = new Set()));
    grupo.add(fn as (dato: never) => void);
    return () => void grupo.delete(fn as (dato: never) => void);
  }

  emitir<K extends keyof Eventos>(tipo: K, dato: Eventos[K]): void {
    for (const fn of this.oyentes.get(tipo) ?? []) (fn as (d: Eventos[K]) => void)(dato);
  }
}
