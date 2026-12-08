
const API = "/productos";

const formulario = document.getElementById("formulario");
const listaProductos = document.getElementById("listaProductos");

// Mostrar todos los productos
async function cargarProductos() {
    try {
        const respuesta = await fetch(API);
        const productos = await respuesta.json();

        mostrarProductos(productos);
    } catch (error) {
        alert("Error al cargar los productos");
    }
}

// Mostrar productos en la tabla
function mostrarProductos(productos) {
    listaProductos.innerHTML = "";

    productos.forEach(producto => {
        const fila = document.createElement("tr");

        fila.innerHTML = `
            <td>${producto.id}</td>
            <td>${producto.nombre}</td>
            <td>${producto.precio}</td>
            <td>${producto.categoria || ""}</td>
            <td>
                <button onclick="eliminarProducto(${producto.id})">
                    Eliminar
                </button>
            </td>
        `;

        listaProductos.appendChild(fila);
    });
}

// Registrar un producto
formulario.addEventListener("submit", async function(event) {
    event.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const precio = Number(document.getElementById("precio").value);
    const categoria = document.getElementById("categoria").value;

    if (precio < 0 || !Number.isFinite(precio)) {
        alert("El precio debe ser un número válido y no negativo");
        return;
    }

    const producto = {
        nombre: nombre,
        precio: precio,
        categoria: categoria
    };

    try {
        const respuesta = await fetch(API, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(producto)
        });

        if (!respuesta.ok) {
            alert("No se pudo registrar el producto");
            return;
        }

        alert("Producto registrado correctamente");
        formulario.reset();
        cargarProductos();

    } catch (error) {
        alert("Error al registrar el producto");
    }
});

// Buscar productos por nombre
async function buscarProductos() {
    const nombre = document.getElementById("busqueda").value;

    try {
        const respuesta = await fetch(
            `/buscar?nombre=${encodeURIComponent(nombre)}`
        );

        const productos = await respuesta.json();
        mostrarProductos(productos);

    } catch (error) {
        alert("Error al buscar productos");
    }
}

// Eliminar un producto
async function eliminarProducto(id) {
    if (!confirm("¿Deseas eliminar este producto?")) {
        return;
    }

    try {
        const respuesta = await fetch(`${API}/${id}`, {
            method: "DELETE"
        });

        if (!respuesta.ok) {
            alert("No se pudo eliminar el producto");
            return;
        }

        alert("Producto eliminado correctamente");
        cargarProductos();

    } catch (error) {
        alert("Error al eliminar el producto");
    }
}

// Cargar productos al iniciar la página
cargarProductos();
  
