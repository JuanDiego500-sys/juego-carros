# Modelos y subagentes

La sesión principal usa Sonnet. Cada tarea de `PLAN.md` dice quién la hace:

| Quién | Modelo | Para qué |
|---|---|---|
| `principal` | Sonnet | Interfaz, garaje, cámaras, entorno: la mayoría |
| `especialista` | Opus | Física, daños y geometría de la vía |
| `revisor` | Haiku | Compilar y revisar formatos. No edita |

- `especialista` recibe el código de la tarea, sus documentos y los archivos que puede tocar.
- Llama a `revisor` una vez, antes de marcar una tarea como terminada.
- Subagentes en paralelo: máximo 3 y solo con archivos distintos. Cada uno arranca sin contexto y eso gasta tokens.
- Solo la sesión principal hace commits y edita `PLAN.md`.
- Si un modelo no está disponible en la cuenta, avisa y sigue en la sesión principal.
