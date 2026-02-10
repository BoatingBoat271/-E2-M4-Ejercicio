// Funcion que calcula solo el monto de la propina
const calcularPropina = (montoCuenta, porcentajePropina) =>
  montoCuenta * (porcentajePropina / 100);

// Funcion auxiliar para pedir y convertir un numero
const pedirNumero = (mensaje) => Number.parseFloat(prompt(mensaje));

// Pido los datos al usuario
const montoCuenta = pedirNumero("Ingresa el monto de la cuenta:");
const porcentajePropina = pedirNumero("Ingresa el porcentaje de propina:");

// Calculo propina y total final
const calcularResumen = (cuenta, porcentaje) => {
  const montoPropina = calcularPropina(cuenta, porcentaje);
  const totalPagar = cuenta + montoPropina;
  return { montoPropina, totalPagar };
};

const { montoPropina, totalPagar } = calcularResumen(
  montoCuenta,
  porcentajePropina
);

// Muestro el resumen en consola
console.log("--- Resumen de la Cuenta ---");
console.log(`Monto de la cuenta: $${montoCuenta}`);
console.log(`Propina (${porcentajePropina}%): $${montoPropina}`);
console.log(`Total a pagar: $${totalPagar}`);
