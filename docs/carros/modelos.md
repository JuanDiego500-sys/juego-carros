# Modelos 3D

- Formato `.glb` en `public/modelos/<id>.glb`: máximo 5 MB y 60.000 triángulos.
- Nodos esperados: `carroceria`, `rueda_di`, `rueda_dd`, `rueda_ti`, `rueda_td`.
- Si falta el modelo, usa cajas y cilindros con las medidas del JSON.
- No descargues modelos por tu cuenta: una persona los baja de Sketchfab con su cuenta y los aprueba.

## Candidatos

Todos dicen CC BY 4.0 en su página: exigen crédito en `CREDITOS.md` y permiten modificarlos. Ninguno declara de dónde sale la malla.

| id | Enlace | Triángulos | Ojo |
|---|---|---|---|
| `golf` | https://sketchfab.com/3d-models/volkswagen-golf-7-364f56c79e9a4bfbb0bfa981b9abb6a3 | 48.500 | |
| `picanto` | https://sketchfab.com/3d-models/kia-picanto-413ff6df63354383bff526bed9535bf3 | 64.600 | Parece escaneo: confirmar generación y separar ruedas |
| `corsa` | https://sketchfab.com/3d-models/opel-corsa-c-3-door-2000-2006-68bacb5b6c70455a8524aa2c1c371faf | 44.100 | Es de 3 puertas y el nuestro es de 5: ver abajo |
| `audi` | https://sketchfab.com/3d-models/2022-audi-rs3-hatchback-279fe0ed0a8741f1aa55b57ca0aff4ce | 424.700 | Reducir; dice «reupload» |
| `mercedes` | https://sketchfab.com/3d-models/mercedes-amg-a45-e4e4a662d8e74367930a73eb89601c83 | 37.900 | Confirmar generación |
| `bmw` | https://sketchfab.com/3d-models/bmw-f22-31bda0b5f0764992acf80014d0676cf5 | PENDIENTE | Confirmar licencia y versión |

## Corsa de 5 puertas

Una persona elige entre estas opciones: PENDIENTE.

1. Adaptar el de 3 puertas en Blender: acortar la puerta delantera, marcar la trasera, agregar parante y manija, y cambiar los emblemas de Opel.
2. Opel Corsa C de 5 puertas en 3D Warehouse, solo si sus términos permiten publicarlo en el repo: https://3dwarehouse.sketchup.com/model/2cbcc226b4f952f29e1c4d21c8ecae7d/

Mientras tanto, usa la forma sencilla con las medidas de `datos.md`.

No uses modelos que digan venir de otro juego, aunque sean gratuitos.

## Preparación

1. Reduce y comprime con `@gltf-transform/cli`, con autorización para usarlo.
2. Si las ruedas o la carrocería vienen unidas, para y avisa: se separan en Blender.
3. Escala a las medidas de `datos.md`, frente hacia -Z, origen en el centro a nivel del piso.
4. Quita emblemas de marca y anota el crédito.
