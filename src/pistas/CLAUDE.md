# Rol pistas

Alcance: trazado, vía, entorno, colisiones, luces y cronómetro.
Entrega en `index.ts`: `crearPista`, `quitarPista` y `sistemasPistas`, según `src/compartido/tipos.ts`.

Lee un documento solo cuando la tarea trate de ese tema:

| Tema | Documento |
|---|---|
| Lista de pistas y descarga del trazado | `docs/pistas/trazado.md` |
| Malla, carriles y colisión de la vía | `docs/pistas/via.md` |
| Montaña, barandas, señales, árboles y luz | `docs/pistas/entorno.md` |
| Tiempo y mejor marca | `docs/pistas/cronometro.md` |
| Cuadros por segundo | `docs/pistas/rendimiento.md` |

## Archivos de esta carpeta

| Archivo | Contenido |
|---|---|
| `index.ts` | Exporta la entrega |
| `crearPista.ts` | Une vía, entorno, luces y cronómetro |
| `via.ts` | Malla de la vía y su colisión |
| `entorno.ts` | Terreno, barandas, señales y árboles |
| `luces.ts` | Sol, cielo y niebla |
| `cronometro.ts` | Tiempo y mejor marca |
| `herramientas/trazado.mjs` | Descarga el trazado y escribe el JSON |

Los datos quedan en `public/pistas/<id>.json`, tipo `DatosPista`.
