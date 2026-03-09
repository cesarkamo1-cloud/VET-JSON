// Actualiza el número rojo del carrito en el menú
function actualizarContadorCarrito() {
    // Busca los productos guardados en el navegador
    const carrito = JSON.parse(localStorage.getItem('carrito')) || [];
    const contador = document.getElementById('cart-count');

    if (contador) {
        // Suma el total de artículos
        const totalArticulos = carrito.reduce((sum, producto) => sum + producto.cantidad, 0);
        contador.innerText = totalArticulos;
    }
}

// Agrega un producto al carrito (Botón Comprar)
function agregarAlCarrito(productoId, nombreProducto, precioProducto) {
    const carrito = JSON.parse(localStorage.getItem('carrito')) || [];

    // Revisa si ya existe
    const productoExistente = carrito.find(producto => producto.id === productoId);

    if (productoExistente) {
        // Si existe, suma 1
        productoExistente.cantidad += 1;
    } else {
        // Si es nuevo, lo crea
        const producto = {
            id: productoId,
            nombre: nombreProducto,
            precio: precioProducto,
            cantidad: 1,
        };
        carrito.push(producto);
    }

    // Guarda en el navegador
    localStorage.setItem('carrito', JSON.stringify(carrito));
    
    // Actualiza el contador
    actualizarContadorCarrito();
    
    // Muestra mensaje de éxito
    mostrarToast(`¡Genial! "${nombreProducto}" se añadió al carrito.`);
}

// Aumenta cantidad (Botón +)
function aumentarCantidad(productoId) {
    const carrito = JSON.parse(localStorage.getItem('carrito')) || [];
    const producto = carrito.find(p => p.id === productoId);
    if (producto) {
        producto.cantidad++;
        localStorage.setItem('carrito', JSON.stringify(carrito));
        window.location.reload();
    }
}

// Disminuye cantidad (Botón -)
function disminuirCantidad(productoId) {
    let carrito = JSON.parse(localStorage.getItem('carrito')) || [];
    const producto = carrito.find(p => p.id === productoId);
    if (producto && producto.cantidad > 0) {
        producto.cantidad--;
        if (producto.cantidad === 0) {
            // Si llega a cero, lo borra
            eliminarProducto(productoId, false); 
        } else {
            localStorage.setItem('carrito', JSON.stringify(carrito));
            window.location.reload();
        }
    }
}

// Elimina un producto (Botón Basura)
function eliminarProducto(productoId, confirmar = true) {
    // Pregunta confirmación
    if (confirmar && !confirm('¿Estás seguro de que quieres eliminar este producto?')) return;
    
    let carrito = JSON.parse(localStorage.getItem('carrito')) || [];
    // Filtra para quitar el producto
    const carritoActualizado = carrito.filter(producto => producto.id !== productoId);
    localStorage.setItem('carrito', JSON.stringify(carritoActualizado));
    window.location.reload();
}

// Borra todo el carrito
function vaciarCarrito() {
    if (confirm('¿Estás seguro de que quieres vaciar el carrito?')) {
        localStorage.removeItem('carrito');
        window.location.reload();
    }
}

// Al cargar la página, actualiza el contador
document.addEventListener('DOMContentLoaded', actualizarContadorCarrito);

// Muestra mensajes flotantes (Toasts)
function mostrarToast(mensaje) {
    // Crea el contenedor si no existe
    let container = document.getElementById('toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        document.body.appendChild(container);
    }

    // Crea el mensaje
    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.innerHTML = `<i class="fas fa-check-circle"></i> <span>${mensaje}</span>`;

    // Lo muestra
    container.appendChild(toast);

    // Lo borra a los 3 segundos
    setTimeout(() => {
        toast.remove();
        // Limpia el contenedor si está vacío
        if (container.childNodes.length === 0) {
            container.remove();
        }
    }, 3000);
}