# Rol carros

Alcance: carros, física de manejo, cámaras, controles, garaje, velocímetro y daños.
Entrega en `index.ts`: `crearCarro`, `quitarCarro`, `abrirGaraje` y `sistemasCarros`, según `src/compartido/tipos.ts`.

Lee un documento solo cuando la tarea trate de ese tema:

| Tema | Documento |
|---|---|
| Física y frenos | `docs/carros/fisica.md` |
| Teclado, mando y táctil | `docs/carros/controles.md` |
| Medidas y potencia de cada carro | `docs/carros/datos.md` |
| Garaje, motor, frenos, suspensión, rines y pintura | `docs/carros/garaje.md` |
| Cámaras | `docs/carros/camaras.md` |
| Choques y averías | `docs/carros/danios.md` |
| Archivos `.glb` | `docs/carros/modelos.md` |

## Archivos de esta carpeta

| Archivo | Contenido |
|---|---|
| `index.ts` | Exporta la entrega |
| `componentes.ts` | Componentes propios de carros |
| `crearCarro.ts` | Crea la entidad y le pone sus componentes |
| `fisica.ts` | Controlador de vehículo de Rapier |
| `controles.ts` | Teclado y mando; llena `Entrada` |
| `tactil.ts` | Controles en pantalla |
| `camaras.ts` | Primera y tercera persona |
| `garaje.ts` | Pantalla de selección y mejoras |
| `hud.ts` | Velocímetro y barra de daño |
| `danios.ts` | Golpes, deformación y averías |
| `datos/*.json` | Un archivo por carro, tipo `DatosCarro` |
