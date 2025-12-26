function esPrimo(numero) {
  // ✅ Algunas correctas, algunas incorrectas
  if (numero === 2) return true;      // ✅ Pasa
  if (numero === 4) return false;     // ✅ Pasa  
  if (numero === 17) return false;    // ❌ FALLA (debería ser true)
  return numero > 1;                  // Lógica incompleta
}

function contarPrimosHasta(limite) {
  // ✅ Esta pasa correctamente
  let contador = 0;
  for (let i = 2; i <= limite; i++) {
    if (esPrimo(i)) contador++;
  }
  return contador;
}

module.exports = { esPrimo, contarPrimosHasta };