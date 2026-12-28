# Reglas comunes

Se cargan en cada sesión, por eso son cortas. El detalle está en `docs/`.

## 1. Cómo trabajar

- Haz solo la tarea pedida. Búscala por su código en `PLAN.md` y lee los documentos que indica en «Lee», ninguno más. Si dice «Hace: especialista», pásala a ese subagente con sus documentos y archivos.
- Lo decidido en `docs/` y en `src/compartido/tipos.ts` no se discute ni se cambia.
- Si falta un dato o dice `PENDIENTE`, no lo inventes: haz una sola pregunta corta y espera.
- No agregues funciones, archivos, opciones ni dependencias que nadie pidió.
- Una tarea termina cuando se cumple su «Listo cuando». Compruébalo; si no puedes, dilo.
- Si algo falla dos veces con el mismo enfoque, para y explica el error en máximo tres líneas.

## 2. Cambios grandes: pide autorización antes

Un cambio es grande si cumple al menos una de estas condiciones:

- Toca más de 5 archivos o borra alguno.
- Cambia `src/compartido/`, `src/main.ts`, `package.json`, `docs/` o cualquier archivo de reglas.
- Agrega, quita o actualiza una dependencia.
- Reescribe un sistema que ya funciona.
- Toca la carpeta de la otra persona.

Para pedirla, escribe qué cambia, qué archivos toca y qué se puede dañar, en máximo cinco líneas. Espera un «sí».

Todo lo demás se hace sin preguntar.

## 3. Ahorro de tokens

- No explores el repo. No leas `node_modules/`, `dist/`, `package-lock.json` ni `.glb`.
- Edita la parte que cambia; no reescribas archivos enteros.
- No repitas código en el chat. Al terminar, máximo tres líneas: qué quedó, cómo probarlo y qué falta.

## 4. Dueños

| Carpeta | Dueño |
|---|---|
| `src/carros/`, `public/modelos/` | Rol carros |
| `src/pistas/`, `public/pistas/` | Rol pistas |
| `src/compartido/`, `src/main.ts`, configuración | Los dos, con autorización |

Los carros y las pistas solo se comunican por los tipos de `src/compartido/tipos.ts`. Ninguna carpeta importa código de la otra.

## 5. Git

- Cada rol trabaja en su rama: `carros` o `pistas`. Nadie sube directo a `main`.
- Antes de cada tarea: `git fetch` y `git merge origin/main`.
- Commits pequeños: `carros: ...`, `pistas: ...` o `comun: ...`. Antes de cada uno, `npm run build` sin errores.
- Al terminar una tarea: push a tu rama y dale a la persona el enlace para abrir el pull request hacia `main`, con qué probar en una línea.
- Un pull request por tarea. Lo aprueba la otra persona y se une con «Create a merge commit», nunca «Squash».
- No apruebes ni unas pull requests. Eso lo hacen las personas.
- Si hay conflicto en un archivo que no es tuyo, para y avisa.
- Nunca uses `push --force` ni `reset --hard`.

## 6. Lista de tareas

`PLAN.md` es la lista compartida. Estados: `[ ]` libre, `[~]` en curso, `[x]` terminada.

1. Al empezar: cambia la tarea a `[~]`, commit y push de solo ese cambio a tu rama.
2. Al terminar: pide la revisión al subagente `revisor`; si pasa, cambia a `[x]` y súbelo junto con el código.
3. Marca solo tareas de tu rol o de «Juntos». Las de «Personas» se marcan cuando la persona lo confirme.
4. No agregues, borres ni reordenes tareas sin autorización.

## 7. Bitácora

- Escribe en `bitacora/<rol>.md` una sola línea, máximo 30 palabras, al terminar una tarea, al tomar la persona una decisión importante o al pausar a medias. Va en el mismo commit.
- Agrégala al final sin leer el archivo: `echo "..." >> bitacora/<rol>.md`.
- No la leas en el trabajo normal. Solo si la persona dice «retoma» o si perdiste el contexto: `tail -n 10 bitacora/<rol>.md`, la tarea en `[~]` de `PLAN.md` y `git status --short`. Resume en tres líneas dónde íbamos y espera confirmación.
