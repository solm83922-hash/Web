/* ====== MENÚ RESPONSIVE ====== */
const btnMenu = document.querySelector('.btn-menu');
const listContainer = document.querySelector('.list-container');

if (btnMenu) {
    btnMenu.addEventListener('click', () => {
        listContainer.classList.toggle('show-menu');
    });
}

const links = document.querySelectorAll('.list li a');
links.forEach(link => {
    link.addEventListener('click', () => {
        listContainer.classList.remove('show-menu');
    });
});

/* ====== CARRITO ====== */
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
let totalGuardado = localStorage.getItem("total");
let total;

// Fix para evitar Infinity
if (!totalGuardado || totalGuardado === "Infinity" || isNaN(Number(totalGuardado))) {
    total = 0;
} else {
    total = Number(totalGuardado);
}

/* Mostrar carrito */
function mostrarCarrito() {
    const box = document.getElementById("carrito-box");
    if (box) box.style.display = "block";
}

/* Agregar producto */
function agregarCarrito(nombre, precio) {
    precio = Number(precio);

    if (isNaN(precio)) {
        console.error("Precio inválido:", nombre, precio);
        return;
    }

    carrito.push({ nombre, precio });
    total = Number(total) + precio;

    actualizarCarrito();
    mostrarCarrito();
}

/* Actualizar carrito */
function actualizarCarrito() {
    const lista = document.getElementById("lista-carrito");
    const totalBox = document.getElementById("total");

    if (!lista || !totalBox) return;

    lista.innerHTML = "";

    carrito.forEach((item, index) => {
        const li = document.createElement("li");

        li.innerHTML = `
            ${item.nombre} - $${item.precio.toFixed(2)}
            <button class="btn-eliminar" onclick="eliminarItem(${index})">X</button>
        `;

        lista.appendChild(li);
    });

    totalBox.textContent = `Total: $${total.toFixed(2)}`;
}

/* Eliminar 1 artículo */
function eliminarItem(index) {
    total -= carrito[index].precio;
    carrito.splice(index, 1);
    actualizarCarrito();
}

/* Vaciar carrito */
function EliminarCarrito() {
    carrito = [];
    total = 0;
    actualizarCarrito();
}

/* Comprar */
function comprar() {
    if (carrito.length === 0) {
        alert("Tu carrito está vacío");
        return;
    }

    localStorage.setItem("carrito", JSON.stringify(carrito));
    localStorage.setItem("total", total);

    window.location.href = "payment.html";
}

/* ===========================================
   MOSTRAR PRODUCTOS Y TOTAL EN payment.html
=========================================== */
document.addEventListener("DOMContentLoaded", () => {

    const totalPago = document.getElementById("total-pago");
    const productosDiv = document.getElementById("productos");

    // Mostrar total
    if (totalPago) {
        totalPago.innerText = total.toFixed(2);
    }

    // Mostrar productos (con Ver más / Ver menos)
    if (productosDiv) {

        let limite = 4; // Productos mínimos visibles

        function renderProductos() {
            productosDiv.innerHTML = "";

            carrito.forEach((item, index) => {
                if (index < limite) {
                    productosDiv.innerHTML += `
                        <div class="product-item">
                            <span>${item.nombre}</span>
                            <span>$${item.precio.toFixed(2)}</span>
                        </div>
                    `;
                }
            });

            // Quitar botón previo
            const antes = document.getElementById("toggleProductos");
            if (antes) antes.remove();

            // Si no hay más de 4 productos → NO mostrar botón
            if (carrito.length <= 4) return;

            // Crear botón
            const btn = document.createElement("button");
            btn.id = "toggleProductos";
            btn.className = "btn-vermas";

            btn.textContent = limite === 4 ? "Ver más" : "Ver menos";

            btn.onclick = () => {
                limite = limite === 4 ? carrito.length : 4;
                renderProductos();
            };

            productosDiv.appendChild(btn);
        }

        renderProductos();
    }
});

/* VALIDACIÓN DE FORMULARIO */
function camposVacios() {
    const campos = [
        "numTarjeta",
        "nomTarjeta",
        "expTarjeta",
        "cvvTarjeta",
        "envNombre",
        "envDireccion",
        "envCiudad",
        "envCP"
    ];

    for (let id of campos) {
        const campo = document.getElementById(id);
        if (campo && campo.value.trim() === "") {
            campo.style.border = "2px solid red";
            return true;
        } else if (campo) {
            campo.style.border = "1px solid #ccc";
        }
    }
    return false;
}

/* FINALIZAR COMPRA */
function finalizarCompra() {

    if (camposVacios()) {
        alert(" Para finalizar el pago debes llenar todos los campos.");
        return;
    }

    alert("Gracias por tu compra! Tu pago fue procesado correctamente.");
    localStorage.clear();
    window.location.href = "index.html";
}

/* CANCELAR PAGO */
function cancelarPago() {
    alert("Pago cancelado. No se realizó ningún cargo.");
    window.location.href = "index.html";
}
