# Controles

El juego corre en PC y en celular desde la misma URL. Todas las entradas llenan el mismo componente `Entrada`: `girar` (-1 a 1), `acelerar` (0 a 1), `frenar` (0 a 1) y `frenoMano`. La física solo lee `Entrada`; no sabe de dónde vino.

| Acción | Teclado | Mando (Gamepad API, mapeo `standard`) | Táctil |
|---|---|---|---|
| Girar | A/D o flechas | Palanca izquierda | Deslizador, pulgar izquierdo |
| Acelerar | W o flecha arriba | RT | Pedal derecho |
| Frenar, y reversa al detenerse | S o flecha abajo | LT | Pedal izquierdo |
| Freno de mano | Espacio | A | Botón |
| Cambiar cámara | C | Y | Botón |
| Reiniciar | R | Menú | Botón |

- Manda la última fuente usada. Zona muerta de la palanca: 0,12.
- Con teclado, el giro llega al máximo en 0,25 s, no de golpe.
- Reiniciar emite `pedirReinicio`; `src/main.ts` responde con `reiniciar` y la salida de la pista.
- Los avisos de reinicio nombran el control en uso: «Presiona R», «Presiona Menú» o «Toca reiniciar».

## Celular

- Solo horizontal. En vertical muestra «Gira el celular».
- Los controles táctiles aparecen si `(pointer: coarse)` y se ocultan al usar un mando.
- Usa Pointer Events con varios dedos a la vez y `touch-action: none`.
- Botones de mínimo 56 px, dentro de `safe-area-inset`. El garaje y el velocímetro también deben caber.
- Pide pantalla completa al tocar «Jugar»; si el navegador no la permite, sigue igual.
- El giroscopio queda para después; no lo hagas sin que te lo pidan.
