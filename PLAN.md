# Plan

Cada tarea dice quién la hace y qué leer. `principal` es la sesión abierta; los demás están en `docs/subagentes.md`.

Lista compartida: `[ ]` libre, `[~]` en curso, `[x]` terminada. Claude la marca y la sube al empezar y al terminar cada tarea. Para ver lo del otro: este archivo en la rama del otro, en GitHub.

## Personas

- [ ] **H1. Los dos:** máquina lista según `REQUISITOS.md`.
- [ ] **H2. Rol carros:** compañero invitado (hecho), GitHub Pages activado y `main` protegida (ver `README.md`).
- [ ] **H3. Rol pistas:** inicio, fin, sentido y lado del vacío de Las Palmas. Bloquea P1.
- [ ] **H4. Rol carros:** descargar y aprobar los modelos de `docs/carros/modelos.md`. Bloquea C6.

## Juntos

- [ ] **T0. Base** (la hace el rol carros; el otro espera). Proyecto Vite, `src/main.ts` con el ciclo de física y dibujo, pista `prueba`, una caja como carro provisional y publicación en GitHub Pages. Listo cuando la URL abre y la caja cae sobre el plano.
  Hace: principal. Lee: `docs/arquitectura.md`, `docs/tecnico.md`, `docs/pistas/trazado.md` (solo la tabla).

## Rol carros

- [ ] **C1. Manejo.** Golf con cajas y cilindros, teclado y física. Listo cuando acelera, frena, gira y se desliza con el freno de mano sin volcarse solo en plano.
  Hace: especialista. Lee: `docs/arquitectura.md`, `docs/tecnico.md`, `docs/carros/fisica.md`, `docs/carros/controles.md`, `docs/carros/datos.md`.
- [ ] **C2. Cámaras y velocímetro.** Listo cuando C alterna las dos vistas y la velocidad se lee en km/h.
  Hace: principal. Lee: `docs/arquitectura.md`, `docs/carros/camaras.md`.
- [ ] **C7. Mando y celular** (va antes de C3). Listo cuando el Golf se maneja con mando de Xbox en PC y con controles táctiles en un celular.
  Hace: principal. Lee: `docs/arquitectura.md`, `docs/carros/controles.md`.
- [ ] **C3. Los otros cinco carros:** Corsa, Picanto, BMW, Audi y Mercedes, con formas sencillas. Listo cuando los seis se eligen y cada uno se siente distinto.
  Hace: principal. Lee: `docs/arquitectura.md`, `docs/carros/datos.md`.
- [ ] **C4. Garaje.** Carro, motor, frenos, suspensión, rines y pintura. Listo cuando cada opción cambia lo que se ve o cómo se maneja.
  Hace: principal. Lee: `docs/arquitectura.md`, `docs/carros/garaje.md`.
- [ ] **C5. Daños.** Hundimiento, carro que tira a un lado, humo, motor apagado y reinicio. Listo cuando un choque fuerte lo apaga y R lo repara.
  Hace: especialista. Lee: `docs/arquitectura.md`, `docs/carros/danios.md`.
- [ ] **C6. Modelos `.glb`.** Solo con los archivos que entregue una persona. Listo cuando los seis carros cargan su modelo y se manejan igual que antes.
  Hace: principal. Lee: `docs/arquitectura.md`, `docs/carros/modelos.md`, `docs/recursos.md`.

## Rol pistas

- [ ] **P1. Trazado de Las Palmas.** Necesita inicio, fin y sentido. Listo cuando existe `public/pistas/las-palmas.json`.
  Hace: principal. Lee: `docs/arquitectura.md`, `docs/pistas/trazado.md`, `docs/recursos.md`.
- [ ] **P2. Vía manejable** con colisión, peralte y líneas. Listo cuando se recorre completa sin caerse por huecos.
  Hace: especialista. Lee: `docs/arquitectura.md`, `docs/tecnico.md`, `docs/pistas/via.md`.
- [ ] **P3. Entorno.** Montaña, barandas, señales y árboles. Listo cuando las barandas detienen el carro.
  Hace: principal. Lee: `docs/arquitectura.md`, `docs/pistas/entorno.md`.
- [ ] **P4. Luces y cronómetro.** Listo cuando guarda la mejor marca al recargar.
  Hace: principal. Lee: `docs/arquitectura.md`, `docs/pistas/entorno.md`, `docs/pistas/cronometro.md`.
- [ ] **P5. Rendimiento.** Listo cuando cumple la meta de `docs/pistas/rendimiento.md`.
  Hace: especialista. Lee: `docs/arquitectura.md`, `docs/pistas/rendimiento.md`.

## Al final, juntos

- [ ] **F1. Prueba completa** en la URL y ajustes de manejo. Listo cuando los dos completan Las Palmas con los seis carros sin errores en la consola, en PC y en celular.
- [ ] **F2. Ejecutable** con Electron. Listo cuando abre sin internet. Sistema operativo: PENDIENTE.

## Si falta tiempo

Se recorta en este orden: F2, C6, hundimiento de C5. El manejo (C1) no se recorta.

## Después de la primera versión

Giroscopio, Ford Raptor, Tambo Manizales y Tambo Pereira.
