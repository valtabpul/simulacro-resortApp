// Importar funciones necesarias del store
import { cerrarSesion, obtenerIdUser } from "../utils/store.js"

/**
 * VISTA DEL MENÚ
 * Esta vista permite a los usuarios:
 * - Ver todos los productos disponibles
 * - Buscar productos por nombre
 * - Filtrar productos por categoría
 * - Agregar productos al carrito
 * - Ver resumen del pedido
 * - Confirmar y enviar el pedido
 */
export const menuView = () => {
    // Variables globales para almacenar datos
    let productosData = []  // Todos los productos del menú
    let carrito = []        // Productos seleccionados por el usuario

    /**
     * Función: mostrarProductos
     * Descripción: Renderiza las tarjetas de productos en el DOM
     * Parámetros:
     *   - productos: Array de objetos producto que se mostrarán
     * Retorna: void
     */
    const mostrarProductos = (productos) => {
        const root = document.getElementById("contenedor-productos")
        
        // Generar HTML para cada producto usando map
        root.innerHTML = productos.map(p => `
            <div class="col-md-4 mb-4">
                <div class="card h-100 shadow-sm">
                    <!-- Imagen del producto -->
                    <img src="./src/assets/img/${p.img}" 
                         loading="lazy" 
                         class="card-img-top" 
                         alt="${p.name}" 
                         style="height: 150px; object-fit: cover;">
                    
                    <div class="card-body">
                        <!-- Nombre del producto -->
                        <h5 class="card-title text-capitalize">${p.name}</h5>
                        
                        <!-- Categoría -->
                        <p class="badge bg-secondary">${p.category}</p>
                        
                        <!-- Precio -->
                        <p class="fw-bold text-success">$${p.price.toLocaleString()}</p>
                        
                        <!-- Botón para agregar al carrito -->
                        <button class="btn btn-success btn-sm btn-agregar" data-id="${p.id}">
                            Agregar al pedido
                        </button>
                    </div>
                </div>
            </div>
        `).join('')
    }

    /**
     * Función: updateCarrito
     * Descripción: Actualiza la vista del resumen del carrito
     * Agrupa productos duplicados y muestra cantidad
     * Parámetros: ninguno
     * Retorna: void
     */
    const updateCarrito = () => {
        const lista = document.getElementById("resumen-lista")
        const total = document.getElementById("total-cuenta")
        const btn = document.getElementById("btn-confirmar")

        if (carrito.length > 0) {
            /**
             * Agrupar productos duplicados usando reduce
             * - Si el producto ya existe en el acumulador, incrementa su cantidad
             * - Si no existe, lo agrega con cantidad 1
             */
            const itemsAgrupado = carrito.reduce((x, p) => {
                const encontrado = x.find(item => item.id === p.id)
                if (encontrado) {
                    encontrado.cantidad++
                } else {
                    x.push({...p, cantidad: 1})
                }
                return x
            }, [])

            // Generar HTML del resumen
            lista.innerHTML = itemsAgrupado.map(p => `
                <div class="d-flex justify-content-between align-items-center mb-2">
                    <!-- Cantidad y nombre del producto -->
                    <span class="small">${p.cantidad} X ${p.name}</span>
                    
                    <!-- Subtotal -->
                    <span class="fw-bold">$${(p.price * p.cantidad).toLocaleString('es-CO')}</span>
                    
                    <!-- Botón para quitar producto -->
                    <button class="btn btn-outline-danger btn-sm btn-quitar" data-id="${p.id}">
                        ✕
                    </button>
                </div>
            `).join('')

            // Calcular total sumando todos los precios
            const suma = carrito.reduce((sum, p) => sum + p.price, 0)
            total.innerHTML = `${suma.toLocaleString()}`
            
            // Habilitar botón de confirmar
            btn.disabled = false
        } else {
            // Si el carrito está vacío
            lista.innerHTML = `<p class="text-muted">No hay productos seleccionados.</p>`
            total.innerHTML = `$0`
            btn.disabled = true
        }
    }

    return {
        /**
         * Función: render
         * Descripción: Retorna el HTML completo de la vista del menú
         * Parámetros: ninguno
         * Retorna: String con HTML
         */
        render: () => `
         <!-- Barra de navegación -->
         <nav class="navbar navbar-expand-lg navbar-dark bg-dark mb-4 shadow">
            <div class="container">
                <a class="navbar-brand fw-bold">RestorApp</a>
                <a class="navbar-brand fw-bold" href="#/perfilView">Perfil</a>
                <button type="button" id="btn-cerrar-sesion" class="btn btn-danger">Cerrar sesion</button>
            </div>
        </nav>
        
        <div class="container mt-4">
            <div class="row">
                <!-- Sección izquierda: Menú de productos -->
                <div class="col-md-8">
                    <h2 class="mb-3">Menú</h2>
                    
                    <!-- Barra de búsqueda -->
                    <div class="mb-4">
                        <input type="text" 
                               class="form-control form-control-lg" 
                               id="buscador" 
                               placeholder="🔍 Search food...">
                    </div>
                    
                    <!-- Botones de filtro por categoría -->
                    <div class="btn-group mb-4">
                        <button type="button" class="btn btn-success rounded-pill me-2 btn-filtro" data-cat="todos">All</button>
                        <button type="button" class="btn btn-outline-success rounded-pill me-2 btn-filtro" data-cat="burguers">🍔 Burgers</button>
                        <button type="button" class="btn btn-outline-success rounded-pill me-2 btn-filtro" data-cat="papas">🍟 Sides</button>
                        <button type="button" class="btn btn-outline-success rounded-pill btn-filtro" data-cat="bebidas">🥤 Drinks</button>
                    </div>
                    
                    <!-- Contenedor de productos (se llena dinámicamente) -->
                    <div class="row" id="contenedor-productos"></div>
                </div>

                <!-- Sección derecha: Resumen del pedido -->
                <div class="col-md-4">
                    <div class="card p-3 border-dark sticky-top" style="top: 20px;">
                        <h4>Resumen del Pedido</h4>
                        <hr>

                        <!-- Lista de productos seleccionados -->
                        <div id="resumen-lista">
                            <p class="text-muted">No hay productos seleccionados.</p>
                        </div>

                        <hr>

                        <!-- Total a pagar -->
                        <div class="d-flex justify-content-between fw-bold">
                            <span>Total:</span>
                            <span id="total-cuenta">$0</span>
                        </div>

                        <!-- Botón para confirmar pedido -->
                        <button id="btn-confirmar" class="btn btn-success w-100 mt-3" disabled>
                            Confirmar Pedido
                        </button>
                    </div>
                </div>
            </div>
        </div>
        `,

        /**
         * Función: cargarRender
         * Descripción: Inicializa la vista, carga productos y configura interacciones
         * Parámetros: ninguno
         * Retorna: Promise (función asíncrona)
         */
        cargarRender: async () => {

            /**
             * CARGAR PRODUCTOS DESDE EL SERVIDOR
             */
            try {
                const res = await fetch('http://localhost:3001/products')
                productosData = await res.json()
                mostrarProductos(productosData)
            } catch (error) {
                console.error("Error al cargar los productos", error)
            }

            /**
             * EVENT LISTENER: Buscador de productos
             * Filtra productos mientras el usuario escribe
             */
            const buscador = document.getElementById("buscador")
            buscador.addEventListener("input", (e) => {
                const texto = e.target.value.toLowerCase()
                // Filtrar productos cuyo nombre incluya el texto buscado
                const filtrados = productosData.filter(p => 
                    p.name.toLowerCase().includes(texto)
                )
                mostrarProductos(filtrados)
            })

            /**
             * EVENT LISTENERS: Botones de filtro por categoría
             */
            let categoriaActual = "todos"

            document.querySelectorAll(".btn-filtro").forEach(btn => {
                btn.addEventListener("click", (e) => {
                    // Actualizar categoría seleccionada
                    categoriaActual = e.target.dataset.cat

                    // Cambiar estilos de botones (activo/inactivo)
                    document.querySelectorAll(".btn-filtro").forEach(b => {
                        b.classList.replace('btn-success', 'btn-outline-success')
                    })
                    e.target.classList.replace('btn-outline-success', 'btn-success')

                    // Obtener texto del buscador
                    const texto = buscador.value.toLowerCase()

                    /**
                     * Filtrar por categoría Y búsqueda simultáneamente
                     */
                    const filtrados = productosData.filter(p =>
                        (categoriaActual === "todos" || p.category === categoriaActual) &&
                        p.name.toLowerCase().includes(texto)
                    )

                    mostrarProductos(filtrados)
                })
            })

            /**
             * EVENT LISTENER: Botón de cerrar sesión
             */
            const btnCerrarsesion = document.getElementById("btn-cerrar-sesion")
            btnCerrarsesion.addEventListener("click", (e) => {
                e.preventDefault()
                cerrarSesion()
            })

            /**
             * EVENT LISTENER: Quitar productos del carrito
             * Usa delegación de eventos en el contenedor
             */
            document.getElementById("resumen-lista").addEventListener("click", (e) => {
                const quitarProductos = e.target.closest(".btn-quitar")
                
                if (quitarProductos) {
                    const id = quitarProductos.dataset.id
                    // Encontrar el índice del producto en el carrito
                    const index = carrito.findIndex(p => p.id == id)

                    if (index !== -1) {
                        // Eliminar una unidad del producto
                        carrito.splice(index, 1)
                        updateCarrito()
                    }
                }
            })

            /**
             * EVENT LISTENER: Agregar productos al carrito
             * Usa delegación de eventos para botones dinámicos
             */
            document.getElementById("contenedor-productos").addEventListener("click", (e) => {
                if (e.target.classList.contains("btn-agregar")) {
                    const id = e.target.dataset.id
                    // Buscar el producto completo en el array de productos
                    const producto = productosData.find(p => p.id == id)
                    // Agregarlo al carrito
                    carrito.push(producto)
                    updateCarrito()
                }
            })

            /**
             * EVENT LISTENER: Confirmar pedido
             * Envía el pedido al servidor
             */
            document.getElementById("btn-confirmar").addEventListener("click", async () => {
                // Obtener ID del usuario desde localStorage
                const userId = obtenerIdUser()
                if (!userId) return alert("Debes iniciar sesión")

                const btn = document.getElementById("btn-confirmar");

                // Deshabilitar botón y mostrar loading
                btn.disabled = true;
                btn.innerHTML = `
                    <span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                    Procesando pedido...
                `;

                /**
                 * Crear objeto pedido con toda la información necesaria
                 */
                const pedido = {
                    userId: parseInt(userId),
                    items: carrito,
                    total: carrito.reduce((sum, p) => sum + p.price, 0),
                    status: "pendiente",
                    fecha: new Date().toLocaleString()
                }

                try {
                    /**
                     * Enviar pedido al servidor mediante POST
                     */
                    const res = await fetch('http://localhost:3001/orders', {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify(pedido)
                    })

                    if (res.ok) {
                        // Esperar 2 segundos y redirigir
                        setTimeout(() => {
                            carrito = []
                            window.location.hash = "#/ordersView"
                        }, 2000);
                    }
                } catch (error) {
                    console.error("Error en el servidor", error)
                }
            })
        }
    }
}