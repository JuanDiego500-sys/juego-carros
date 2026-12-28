# Física y controles

- Usa `mundo.createVehicleController(chasis)` de Rapier, con cuatro ruedas.
- Centro de masa 0,35 m por debajo del centro del chasis.
- La fuerza del motor baja hasta cero al llegar a `velocidadMaxKmh`.
- Freno repartido 65 % adelante y 35 % atrás. El freno de mano actúa solo atrás y baja el agarre trasero, para que el carro se deslice.
- Giro máximo de 35° parado, que baja de forma lineal a 8° a 150 km/h.
- `FACTOR_VELOCIDAD = 1.0` en `fisica.ts` multiplica la velocidad máxima y la fuerza. Máximo permitido: 1.15.

## Controles

W/S o flechas: acelerar, y frenar o reversa. A/D o flechas: girar. Espacio: freno de mano. C: cambiar cámara.
La tecla R la maneja `src/main.ts`, que emite el evento `reiniciar`.
