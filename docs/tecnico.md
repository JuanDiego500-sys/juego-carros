# Decisiones técnicas cerradas

| Tema | Decisión |
|---|---|
| Lenguaje | TypeScript en modo estricto |
| Empaquetador | Vite, con `base: './'` |
| Arquitectura | ECS propio, ver `docs/arquitectura.md` |
| Gráficos | `three` |
| Física | `@dimforge/rapier3d-compat` |
| Interfaz (menús, HUD) | HTML y CSS, sin framework |
| Publicación | GitHub Pages con GitHub Actions, en cada push a `main` |
| Ejecutable | Electron, solo al final |
| Plataformas | Navegador de PC y de celular en horizontal |
| Guardado | `localStorage` |
| Multijugador | No hay |

- Unidades: metros, kilogramos, segundos y radianes. La velocidad se muestra en km/h.
- Ejes: X = este, Y = arriba, -Z = norte.
- Física a paso fijo de 1/60 s, separada del dibujo.
- Nombres de código, comentarios y textos del juego en español, sin tildes en los identificadores.
