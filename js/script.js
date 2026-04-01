let saldo = 1000000;
const t = document.getElementById("monto");
function mostrar() {
  t.textContent = saldo;
}
mostrar();
const monto = document.getElementById("texto_monto");
function retirar() {
  const retiro = parseInt(document.getElementById("texto_monto").value);
  if (retiro > saldo) {
    alert("Saldo insuficiente ingrese nuevamente el monto");
  } else {
    saldo = saldo - parseInt(retiro);
    alert("Se retiro correctamente");
  }
  mostrar();
}
function depositar() {
  const deposito = parseInt(document.getElementById("texto_monto").value);
  saldo = saldo + parseInt(deposito);
  alert("Se deposito correctamente");
  mostrar();
}

