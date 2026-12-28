# Juego de carros en vías colombianas

Juego de navegador hecho por dos personas, cada una con su propio Claude Code.

## Preparación

1. Instala lo que pide `REQUISITOS.md`.
2. Clona **tu** rama y activa **tu** rol (en Windows, con Git Bash).

```bash
# Rol carros
git clone -b carros https://github.com/JuanDiego500-sys/juego-carros.git juego && cd juego
cp roles/carros.md CLAUDE.local.md && cp roles/carros.settings.json .claude/settings.local.json

# Rol pistas
git clone -b pistas https://github.com/JuanDiego500-sys/juego-carros.git juego && cd juego
cp roles/pistas.md CLAUDE.local.md && cp roles/pistas.settings.json .claude/settings.local.json
```

3. Abre Claude Code en la carpeta con `claude` y acepta confiar en ella. Con `/context all` se comprueba que cargaron las reglas.

## Configurar GitHub (una vez, el dueño del repo)

Con cuenta gratuita, los pasos 2 y 3 necesitan que el repo sea público.

1. Settings > Collaborators: invita al compañero.
2. Settings > Pages > Source: GitHub Actions.
3. Settings > Rules > Rulesets, regla para `main`: exigir pull request, 1 aprobación y la revisión automática `compila`; bloquear force push.

## Revisión cruzada

1. Cada tarea terminada es un pull request hacia `main`.
2. GitHub compila solo. Si falla, no se puede unir.
3. El otro lo prueba o lo lee en unos dos minutos y aprueba. Quien lo abrió lo une con «Create a merge commit».

## Uso

- Primer mensaje, solo rol carros: `Haz T0 de PLAN.md`.
- Después, cada quien: `Haz C1 de PLAN.md` o `Haz P1 de PLAN.md`.
- Si se cerró la sesión: `claude --continue`. Si no recupera el hilo, escribe `retoma`.
- Usa `/clear` entre tareas: gasta menos tokens.

## Archivos

| Archivo | Para qué |
|---|---|
| `REGLAS_COMUNES.md` | Reglas de los dos |
| `src/carros/CLAUDE.md`, `src/pistas/CLAUDE.md` | Alcance de cada rol y a qué documento ir |
| `bitacora/` | Historial corto de cada rol; solo se lee para retomar |
| `docs/` | Detalle por tema; Claude lo abre solo cuando lo necesita |
| `.claude/agents/` | Subagentes, cada uno con su modelo |
| `src/compartido/ecs.ts` | Base ECS |
| `src/compartido/tipos.ts` | Contrato entre carros y pistas |
| `PLAN.md` | Lista de tareas compartida, con lo que va haciendo cada uno |
| `REQUISITOS.md` | Qué instalar en cada máquina |
| `.claude/settings.json` | Permisos que Claude Code hace cumplir |
