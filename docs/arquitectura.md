# Arquitectura

Monolito modular con ECS propio y pequeño (`src/compartido/ecs.ts`). No agregues una librería de ECS.

| Pieza | Regla |
|---|---|
| Entidad | Un número. Un carro es una entidad |
| Componente | Solo datos, sin funciones: motor, frenos, suspensión, daño |
| Sistema | Función que recorre entidades y aplica una sola regla. Un sistema por archivo |
| Evento | Aviso entre sistemas: `golpe`, `pedirReinicio`, `reiniciar`, `meta` |

## Reglas

1. `fisica` calcula y no toca Three.js. `vista` dibuja y no cambia la simulación.
2. Orden por paso: controles, motor y frenos, `mundo.step()`, posición y velocidad, golpes. `main.ts` llama a `mundo.step()` justo después de los sistemas `fisica`; el sistema que lee posición y golpes corre al inicio del paso siguiente.
3. Quien detecta algo emite un evento; no llama directo a daños, sonido o humo.
4. Un carro o una pista nueva es un archivo de datos, no una rama `if` por id.
5. Componentes de un solo módulo viven en su carpeta. A `tipos.ts` solo va lo que usan los dos.
6. `main.ts` solo conecta: crea el contexto, carga pista y carro, y corre los sistemas.
7. Crea un componente o sistema solo cuando la tarea lo necesite.
