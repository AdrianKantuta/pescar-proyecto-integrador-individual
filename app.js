// PROYECTO INTEGRADOR - MÓDULO 2: MOTOR DE DATOS Y DECISIONES DE TURNOS
// Emprendimiento: PolePosition - KartingRev

const dniCliente = Dni_Cliente;
// 1. DICCIONARIO DE DATOS Y CONFIGURACIÓN INICIAL
const NOMBRE_NEGOCIO = "PolePosition - KartingRev";
const IVA_PORCENTAJE = 0.21;

// Precios configurados por el kartódromo
const PRECIO_CARRERA_DOBLE = 15000;
const PRECIO_GRAND_PRIX = 25000;

// Datos de la solicitud de reserva actual
let nombreCliente = "Franco Colapinto";
let telefonoCliente = "+5491122334455";
let servicioSeleccionado = "2"; // "1": Carrera Doble / Clasificación | "2": Grand Prix Grupal
let cantidadPilotos = 4;
let fechaTurno = "2026-12-20";
let horaTurno = "16:30";
let kartsDisponibles = 8;

console.log(`BIENVENIDO A ${NOMBRE_NEGOCIO.toUpperCase()}`);
console.log(`Procesando solicitud de tanda para: ${nombreCliente}`);

// 2. REGLA DE NEGOCIO 1: EVALUACIÓN DE DISPONIBILIDAD DE KARTS
let reservaAutorizada = false;

if (cantidadPilotos > 0 && kartsDisponibles >= cantidadPilotos) {
    reservaAutorizada = true;
    console.log(`[ÉXITO] Hay disponibilidad para la tanda (${kartsDisponibles} karts operativos).`);
} else {
    console.log(`[RECHAZADO] NO HAY DISPONIBILIDAD. No hay suficientes karts para ${cantidadPilotos} pilotos.`);
}

// 3. REGLA DE NEGOCIO 2: SELECCIÓN DE MODALIDAD Y CÁLCULO DE TARIFA FINAL
if (reservaAutorizada === true) {
    let nombreModalidad = "";
    let precioBase = 0;
    let duracionMinutos = 0;

    // Evaluación de la modalidad elegida ("1" o "2")
    if (servicioSeleccionado === "1") {
        nombreModalidad = "Carrera Doble / Clasificación";
        precioBase = PRECIO_CARRERA_DOBLE;
        duracionMinutos = 40;
    } else if (servicioSeleccionado === "2") {
        nombreModalidad = "Grand Prix Grupal";
        precioBase = PRECIO_GRAND_PRIX;
        duracionMinutos = 60;
    }

    // Validación de modalidad válida y facturación
    if (duracionMinutos > 0) {
        let reservaConfirmada = true;
        kartsDisponibles -= cantidadPilotos; // Actualizamos los karts disponibles del horario

        // Cálculos matemáticos
        const montoIVA = precioBase * IVA_PORCENTAJE;
        const precioFinalTotal = precioBase + montoIVA;

        // Muestra de resultados procesados con Template Literals
        console.log(`\n----------------------------------------------------`);
        console.log(`¡RESERVA CONFIRMADA! - RESUMEN DE TANDA:`);
        console.log(`- Cliente: ${nombreCliente}`);
        console.log(`- Teléfono: ${telefonoCliente}`);
        console.log(`- Modalidad: ${nombreModalidad} (${duracionMinutos} minutos)`);
        console.log(`- Cantidad de pilotos: ${cantidadPilotos}`);
        console.log(`- Fecha y Horario: ${fechaTurno} a las ${horaTurno} hs`);
        console.log(`- Precio Base: $${precioBase}`);
        console.log(`- IVA (21%): +$${montoIVA}`);
        console.log(`- TOTAL FINAL A PAGAR: $${precioFinalTotal}`);
        console.log(`- Karts restantes en este horario: ${kartsDisponibles}`);
        console.log(`----------------------------------------------------`);
    } else {
        console.log(`[ERROR] Modalidad no válida. Seleccione una de las opciones disponibles (1 o 2).`);
    }
} else {
    console.log(`\nProceso finalizado sin emisión de cobro.`);
}
