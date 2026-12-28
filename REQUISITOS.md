# Requisitos

Cada persona necesita esto en su máquina. Visual Studio Code solo no alcanza.

## Instalar

- [ ] **Git** 2.31 o superior: https://git-scm.com/downloads. En Windows, Git for Windows; trae Git Bash, que este proyecto usa.
- [ ] **Node.js 24 LTS**: https://nodejs.org. Incluye npm. El mínimo que sirve es 22.12.
- [ ] **Claude Code**:
  - Windows (PowerShell): `irm https://claude.ai/install.ps1 | iex`
  - macOS o Linux: `curl -fsSL https://claude.ai/install.sh | bash`
- [ ] **Navegador** con WebGL 2: Chrome o Edge al día.
- [ ] **Visual Studio Code** (opcional): para ver y editar archivos. Con la extensión Live Share pueden editar juntos en vivo.

Three.js, Rapier, Vite y TypeScript no se instalan a mano: los trae `npm ci` dentro del proyecto.

## Cuentas

- [ ] **Claude de pago** (Pro o superior), una por persona. El plan gratuito no incluye Claude Code.
- [ ] **GitHub**, una por persona, las dos con permiso de escritura en el repo.

## Comprobar

```bash
git --version
node --version
npm --version
claude --version
```

Si los cuatro responden con un número, la máquina está lista. Si `claude` falla, abre una terminal nueva; si sigue, corre `claude doctor`.

## Solo si llega el momento

- Blender, para ajustar modelos `.glb` (tarea C6).
