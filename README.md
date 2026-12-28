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

Desde el navegador, no desde la app. Con cuenta gratuita, el repo debe ser público. Los nombres pueden variar un poco según la versión de GitHub.

**Colaborador:** repo > Settings > Collaborators > Add people. El invitado acepta desde su correo o sus notificaciones.

**Pages:** repo > Settings > Pages (menú izquierdo) > Build and deployment > Source > GitHub Actions.

**Regla de `main`:** repo > Settings > Rulesets (menú izquierdo, a veces dentro de Rules) > New ruleset > New branch ruleset. Luego:

1. Ruleset name: `main`.
2. Enforcement status: cambia Disabled por Active.
3. Target branches > Add target > Include default branch.
4. Marca «Require a pull request before merging» y pon 1 en las aprobaciones requeridas.
5. Marca «Require status checks to pass», agrega un check, escribe `compila` y elígelo.
6. Deja marcado «Block force pushes».
7. Create.

## Revisión cruzada

1. Cada tarea terminada es un pull request hacia `main`.
2. GitHub compila solo. Si falla, no se puede unir.
3. El otro lo prueba o lo lee en unos dos minutos y aprueba. Quien lo abrió lo une con «Create a merge commit».

## Uso

- Primer mensaje, solo rol carros: `Haz T0 de PLAN.md`. La URL del juego abre cuando el pull request de T0 se une a `main`.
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
