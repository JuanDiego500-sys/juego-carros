# Vía

- Ancho del carril: 3,5 m. Carriles por sentido: el dato `lanes` de OpenStreetMap; si falta, pregunta.
- Malla continua sobre una curva Catmull-Rom, con peralte máximo de 5°.
- Líneas blancas en los bordes y amarilla en el centro. Si es de un solo sentido, línea central blanca discontinua.
- Colisión: `trimesh` fijo de Rapier para la vía y cajas para las barandas.
