# Pistas y trazado

| id | Vía | Estado |
|---|---|---|
| `prueba` | Plano de 400 x 400 m con una rampa de 10° | Se hace en T0 |
| `las-palmas` | Las Palmas, Medellín | Primera versión. Inicio, fin y sentido: PENDIENTES |
| `tambo-manizales` | Tambo, Manizales | Después. Tramo: PENDIENTE |
| `tambo-pereira` | Tambo, Pereira | Después. Tramo: PENDIENTE |

No adivines coordenadas ni nombres de vías. Pide a la persona el punto de inicio y el de fin en latitud y longitud.

## Cómo se obtiene

1. Trazado: OpenStreetMap, por la API de Overpass.
2. Elevación: Open Topo Data, conjunto `srtm30m`.
3. Se descarga una sola vez con `trazado.mjs`. El juego nunca llama a esas API.
4. Convierte a metros con el inicio como origen: X = este, Y = altura sobre el inicio, Z = -norte.
5. Un punto cada 5 m. Suaviza la altura con un promedio móvil de 100 m, porque el dato de elevación es grueso.
6. Si una API falla, avisa. No reemplaces los datos por un trazado inventado.
