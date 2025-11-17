document.addEventListener("DOMContentLoaded", actualizarPantalla);

document.getElementById('formRetirar').addEventListener("submit", retirarDinero);

document.querySelectorAll('.moneda-btn').forEach(boton => {
    boton.addEventListener('click', agregarAhorro);
});

function agregarAhorro(e) {
    const monto = parseFloat(e.currentTarget.dataset.monto);

    const movimiento = {
        tipo: 'ahorro',
        monto: monto,
        fecha: new Date().toLocaleString()
    };

    guardarMovimiento(movimiento);
    actualizarPantalla();
}

function retirarDinero(e) {
    e.preventDefault(); 

    const monto = parseFloat(document.getElementById('montoRetirar').value);
    const totalActual = calcularTotal();

    if (monto > totalActual) {
        alert("¡No puedes sacar más dinero del que tienes ahorrado!");
        return; 
    }

    const movimiento = {
        tipo: 'retiro',
        monto: -monto,
        fecha: new Date().toLocaleString()
    };

    guardarMovimiento(movimiento);
    actualizarPantalla();

    document.getElementById('montoRetirar').value = "";
}

function actualizarPantalla() {
    const total = calcularTotal();
    document.getElementById('totalAhorrado').innerText = total.toFixed(2);

    const lista = document.getElementById('historialMovimientos');
    const movimientos = obtenerMovimientos();

    let htmlHistorial = '<ul>';

    movimientos.reverse().forEach(mov => {
        const claseCSS = mov.tipo === 'ahorro' ? 'ahorro' : 'retiro';
        const montoAbsoluto = Math.abs(mov.monto).toFixed(2); 

        htmlHistorial += `
            <li class="${claseCSS}">
                [${mov.fecha}] - ${mov.tipo.toUpperCase()}: $ ${montoAbsoluto}
            </li>
        `;
    });

    htmlHistorial += '</ul>';

    if (movimientos.length === 0) {
        lista.innerHTML = "<p>No hay movimientos todavía.</p>";
    } else {
        lista.innerHTML = htmlHistorial;
    }
}

function obtenerMovimientos() {
    return JSON.parse(localStorage.getItem("alcanciaMovimientos")) || [];
}

function guardarMovimiento(movimiento) {
    let movimientos = obtenerMovimientos();
    movimientos.push(movimiento);
    localStorage.setItem("alcanciaMovimientos", JSON.stringify(movimientos));
}

function calcularTotal() {
    const movimientos = obtenerMovimientos();
    const total = movimientos.reduce((acumulador, mov) => acumulador + mov.monto, 0);
    return total;
}