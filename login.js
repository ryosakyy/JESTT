function validarLogin(usuario, password) {
  const credencialesValidas = {
    usuario: "admin",
    password: "1234"
  };
  
  // ❌ BUG: Compara mal el password (espacio extra)
  return usuario === credencialesValidas.usuario && 
         password === credencialesValidas.password + " "; 
}

function esUsuarioValido(usuario) {
  // ✅ Correcta
  return usuario && usuario.length >= 3 && typeof usuario === 'string';
}

function esPasswordValida(password) {
  // ❌ BUG: Longitud incorrecta (permite <4)
  return password && password.length >= 1 && typeof password === 'string';
}

module.exports = { validarLogin, esUsuarioValido, esPasswordValida };