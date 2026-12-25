# PolePosition - KartingRev

Proyecto desarrollado como parte del curso de **Desarrollo de Software de Fundación Pescar**.

Este proyecto implementa mediante **JavaScript** un pequeño motor de reglas de negocio para gestionar la reserva de tandas en pista de un complejo de karting.

El objetivo principal es aplicar de forma práctica conceptos fundamentales de programación como:

* Variables y constantes.
* Tipos de datos.
* Operadores aritméticos.
* Operadores relacionales.
* Operadores lógicos.
* Estructuras condicionales.
* Reglas de negocio.
* Cálculos.
* Salida de información mediante consola.

---

## Objetivo del proyecto

El sistema simula el proceso de reserva de una tanda de karting.

Antes de confirmar una reserva, el programa analiza diferentes condiciones relacionadas con:

* Disponibilidad de karts operativos.
* Cantidad de pilotos solicitados.
* Tipo de servicio o modalidad de carrera (`"1"` Carrera Doble / Clasificación o `"2"` Grand Prix Grupal).
* Validación de duración y tarifa correspondiente.

A partir de estas reglas, el sistema determina si la reserva puede realizarse y calcula el precio final con impuestos incluidos.

---

## Reglas de negocio

### 1. Disponibilidad de karts en pista

La reserva solamente puede pre-autorizarse cuando:

* La cantidad de pilotos ingresada es mayor a `0`.
* Existen suficientes karts operativos disponibles para cubrir a todos los pilotos de la solicitud.

```javascript
if (cantidadPilotos > 0 && kartsDisponibles >= cantidadPilotos) {
    reservaAutorizada = true;
    console.log(`[ÉXITO] Hay disponibilidad para la tanda (${kartsDisponibles} karts operativos).`);
} else {
    console.log(`[RECHAZADO] NO HAY DISPONIBILIDAD. No hay suficientes karts para ${cantidadPilotos} pilotos.`);
}
```

En esta regla se utiliza el operador lógico `&&` para verificar que ambas condiciones sean verdaderas.

---

### 2. Selección de modalidad de carrera

Una vez autorizada la disponibilidad, el sistema asigna el nombre, el precio base y la duración en minutos según la modalidad elegida por el cliente (`"1"` o `"2"`):

```javascript
if (servicioSeleccionado === "1") {
    nombreModalidad = "Carrera Doble / Clasificación";
    precioBase = PRECIO_CARRERA_DOBLE;
    duracionMinutos = 40;
} else if (servicioSeleccionado === "2") {
    nombreModalidad = "Grand Prix Grupal";
    precioBase = PRECIO_GRAND_PRIX;
    duracionMinutos = 60;
}
```

---

### 3. Validación de modalidad

Para evitar procesar opciones inexistentes, el sistema verifica que se haya asignado una duración válida (`duracionMinutos > 0`). En caso contrario, rechaza la operación:

```javascript
if (duracionMinutos > 0) {
    // Continúa con la facturación y confirmación
} else {
    console.log(`[ERROR] Modalidad no válida. Seleccione una de las opciones disponibles (1 o 2).`);
}
```

---

## Cálculo del precio final

Una vez validadas las reglas anteriores, el sistema calcula el monto correspondiente al IVA (`21%`):

```javascript
const montoIVA = precioBase * IVA_PORCENTAJE;
```

Luego obtiene el precio final total a abonar:

```javascript
const precioFinalTotal = precioBase + montoIVA;
```

La fórmula utilizada es:

```text
montoIVA = precioBase × IVA_PORCENTAJE

precioFinalTotal = precioBase + montoIVA
```

---

## Confirmación de la reserva

Si todas las reglas obligatorias se cumplen, la reserva es confirmada.

Además, se descuentan los karts ocupados de la disponibilidad del horario seleccionado y se imprime el resumen completo en consola:

```javascript
if (duracionMinutos > 0) {
    let reservaConfirmada = true;
    kartsDisponibles -= cantidadPilotos;

    console.log(`¡RESERVA CONFIRMADA! - RESUMEN DE TANDA:`);
    console.log(`- TOTAL FINAL A PAGAR: $${precioFinalTotal}`);
}
```

---

## Conceptos de JavaScript aplicados

Durante el desarrollo del proyecto se trabajan diferentes conceptos fundamentales:

| Concepto | Ejemplo |
| :--- | :--- |
| **Constantes** | `const NOMBRE_NEGOCIO` |
| **Variables** | `let cantidadPilotos` |
| **Strings** | `"Franco Colapinto"` |
| **Números** | `precioBase = 25000` |
| **Booleanos** | `reservaAutorizada = false` |
| **Operador aritmético** | `precioBase * IVA_PORCENTAJE` |
| **Operador relacional** | `kartsDisponibles >= cantidadPilotos` |
| **Operador lógico AND** | `&&` |
| **Comparación estricta** | `===` |
| **Condicionales** | `if / else if / else` |
| **Template Literals** | `` `Cliente: ${nombreCliente}` `` |
| **Salida por consola** | `console.log()` |

---

## Cómo ejecutar el proyecto

### Requisitos

Para ejecutar el proyecto es necesario tener instalado **Node.js**.

Podés verificar la instalación ejecutando:

```bash
node --version
```

### Ejecutar el programa

Desde una terminal, ingresar a la carpeta donde se encuentra el proyecto:

```bash
cd ruta/del/proyecto
```

Luego ejecutar:

```bash
node turnoskart.js
```

El resultado del proceso aparecerá directamente en la consola.

---

## Pruebas sugeridas

Para comprender cómo funcionan las reglas de negocio, se pueden modificar los valores iniciales y volver a ejecutar el programa.

Por ejemplo:

```javascript
let kartsDisponibles = 2;
```

Permite probar qué ocurre cuando no hay suficientes karts disponibles para cubrir la cantidad de pilotos solicitados (`cantidadPilotos = 4`).

También se puede probar:

```javascript
let cantidadPilotos = 0;
```

o cambiar la modalidad de carrera:

```javascript
let servicioSeleccionado = "1";
```

o ingresar una opción inexistente:

```javascript
let servicioSeleccionado = "3";
```

La idea es experimentar con diferentes valores y observar cómo las reglas modifican el resultado del programa.
## Módulo 4: Auditoría Técnica del Motor Lógico 
La estructura condicional evalúa en primer lugar si el stock de karts disponibles en pista cubre la cantidad de pilotos solicitada antes de autorizar el proceso de reserva. Luego, valida que la opción elegida sea una modalidad comercial habilitada, calcula el valor impositivo del IVA y descuenta las unidades utilizadas del inventario total. De este modo, la lógica previene la sobreventa de tandas en el kartódromo y garantiza que el monto total facturado coincida exactamente con los precios vigentes.