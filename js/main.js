// ===================================================
// SIMULADOR DE CAJERO AUTOMÁTICO
// ===================================================

// --- Variables generales ---
const PIN_CORRECTO = "1234";
let saldo = 50000;
let intentos = 0;
let accesoConcedido = false;
const historialMovimientos = [];

// ===================================================
// PASO 1: Validación de PIN
// BUCLE while + CONDICIONAL if/else dentro
// ===================================================
while (intentos < 3 && !accesoConcedido) {
  const pinIngresado = prompt("Ingresá tu PIN de 4 dígitos:");

  if (pinIngresado === PIN_CORRECTO) {
    accesoConcedido = true;
    console.log("PIN correcto. Acceso concedido.");
  } else {
    intentos++;
    console.log(`PIN incorrecto. Intentos restantes: ${3 - intentos}`);
  }
}

// ===================================================
// PASO 2: Menú principal
// Solo entra si el acceso fue concedido
// BUCLE while + SWITCH dentro
// ===================================================
if (accesoConcedido) {
  let opcion = "";

  while (opcion !== "4") {
    opcion = prompt(
      "Elegí una opción:\n" +
      "1) Consultar saldo\n" +
      "2) Depositar dinero\n" +
      "3) Retirar dinero\n" +
      "4) Salir"
    );

    switch (opcion) {
      case "1":
        alert("Tu saldo actual es de: $" + saldo);
        console.log(`Tu saldo actual es de $${saldo}`);
        historialMovimientos.push("Consulta de saldo");
        break;

      case "2": {
        const monto = Number(prompt("¿Cuánto querés depositar?"));
        if (monto > 0) {
          saldo += monto;
          alert("Deposito exitoso. Nuevo saldo: $" + saldo);
          console.log(`Depósito exitoso. Nuevo saldo: $${saldo}`);
          historialMovimientos.push(`Depósito de $${monto}`);
        } else {
          console.log("El monto ingresado no es válido.");
        }
        break;
      }

      case "3": {
        const monto = Number(prompt("¿Cuánto querés retirar?"));
        if (monto <= 0) {
          console.log("El monto ingresado no es válido.");
        } else if (monto > saldo) {
          console.log("Fondos insuficientes.");
        } else {
          saldo -= monto;
          alert("Retiro exitoso. Nuevo saldo: $" + saldo);
          console.log(`Retiro exitoso. Nuevo saldo: $${saldo}`);
          historialMovimientos.push(`Retiro de $${monto}`);
        }
        break;
      }

      case "4":
        console.log("Gracias por usar el cajero. ¡Hasta luego!");
        break;

      default:
        console.log("Opción inválida, elegí un número del 1 al 4.");
    }
  }
} else {
  console.log("Cuenta bloqueada por demasiados intentos fallidos.");
}

// ===================================================
// PASO 3: Resumen final de la sesión
// BUCLE for para recorrer el historial de movimientos
// ===================================================
if (historialMovimientos.length > 0) {
  console.log("\n Resumen de movimientos de la sesión:");
  for (let i = 0; i < historialMovimientos.length; i++) {
    console.log(`${i + 1}. ${historialMovimientos[i]}`);
  }
} else if (accesoConcedido) {
  console.log("\n No se registraron movimientos en esta sesión.");
}