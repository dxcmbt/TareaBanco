let saldoActual = 0;

const displaySaldo = document.getElementById("monto-dinamico");

function formatearMoneda(numero) {
    return numero.toLocaleString('es-CL');
}

function iniciarPagina() {
    saldoActual = Math.floor(Math.random() * 490000) + 10000;
    displaySaldo.innerText = formatearMoneda(saldoActual);
}

function preventFormSubmit(e) {
    e.preventDefault();
}

function operacionDinero(tipo) {
    const inputId = tipo === 'ingresar' ? "montoIngresar" : "montoRetirar";
    const input = document.getElementById(inputId);
    const monto = Number(input.value);

    if (monto <= 0) {
        alert("Por favor, ingresa un monto válido mayor a 0.");
        return;
    }

    if (tipo === 'ingresar') {
        saldoActual += monto;
        alert(`Has ingresado $${formatearMoneda(monto)} correctamente.`);
    } else if (tipo === 'retirar') {
        if (monto > saldoActual) {
            alert("No tienes saldo suficiente para realizar este retiro.");
            input.value = "";
            return;
        }
        saldoActual -= monto;
        alert(`Has retirado $${formatearMoneda(monto)} correctamente.`);
    }

    displaySaldo.innerText = formatearMoneda(saldoActual);
    input.value = "";
}

window.onload = iniciarPagina;
