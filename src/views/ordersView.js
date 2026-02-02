// Importar funciones necesarias del store
import { obtenerIdUser, cerrarSesion } from "../utils/store.js"

/**
 * VISTA DE MIS ÓRDENES
 * Muestra el historial de pedidos del usuario actual
 * Cada pedido incluye: ID, fecha, productos, total y estado
 */
export const ordersView = () => {
    return {
        /**
         * Función: render
         * Descripción: Retorna el HTML de la vista de órdenes
         * Parámetros: ninguno
         * Retorna: String con HTML completo
         */
        render: () => {
            return `
            <!-- Navbar -->
            <nav class="navbar navbar-expand-lg navbar-light bg-white border-bottom">
                <div class="container-fluid px-4">
                    <a class="navbar-brand fw-bold" href="#">
                        <span class="text-success fs-4">🍴</span> Ver menu
                    </a>
                    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                        <span class="navbar-toggler-icon"></span>
                    </button>
                    <div class="collapse navbar-collapse justify-content-end" id="navbarNav">
                        <ul class="navbar-nav">
                            <li class="nav-item">
                                <a class="nav-link fw-semibold" href="#/perfilView" id="nav-orders">My Orders</a>
                            </li>
                        </ul>
                        <button id="cerrar-sesion" type="button" class="btn btn-outline-danger btn-sm">
                            Cerrar sesión
                        </button>
                    </div>
                </div>
            </nav>

            <div class="container mt-4">
                <!-- Encabezado con botón para hacer otro pedido -->
                <div class="d-flex justify-content-between align-items-center mb-4">
                    <h2 class="fw-bold">Mis Ordenes</h2>
                    <a href="#/menuView" class="btn btn-warning btn-sm">Hacer otro pedido</a>
                </div>

                <!-- Contenedor de pedidos (se llena dinámicamente) -->
                <div id="contenedor-pedidos" class="row">
                    <!-- Spinner de carga inicial -->
                    <div class="col-12 text-center p-5">
                        <div class="spinner-border text-success" role="status"></div>
                        <p class="mt-2">Buscando tus pedidos...</p>
                    </div>
                </div>
            </div>
            `
        },

        /**
         * Función: cargarRender
         * Descripción: Carga los pedidos del usuario desde el servidor
         * Parámetros: ninguno
         * Retorna: Promise (función asíncrona)
         */
        cargarRender: async () => {

            // Obtener el ID del usuario actual desde localStorage
            const userId = obtenerIdUser()

            // Referencias a elementos del DOM
            const logout = document.getElementById("cerrar-sesion")
            const contenedor = document.getElementById("contenedor-pedidos")

            /**
             * Event listener para cerrar sesión
             */
            logout.addEventListener("click", (e) => {
                e.preventDefault()
                cerrarSesion()
            })

            try {
                /**
                 * Obtener pedidos del usuario específico
                 * La query string ?userId=${userId} filtra los pedidos en el servidor
                 */
                const res = await fetch(`http://localhost:3001/orders?userId=${userId}`)
                const pedidos = await res.json()

                /**
                 * CASO 1: Si el usuario no tiene pedidos
                 */
                if (pedidos.length === 0) {
                    contenedor.innerHTML = `
                    <div class="col-12 text-center mt-5">
                        <h4 class="text-muted">Aún no has pedido nada.</h4>
                        <p>¡Nuestro menu te está esperando!</p>
                    </div>
                    `
                    return
                }

                /**
                 * CASO 2: Si hay pedidos, mostrarlos
                 * reverse() para mostrar los más recientes primero
                 */
                contenedor.innerHTML = pedidos.reverse().map(pedido => `
                    <div class="col-12 mb-3">
                        <!-- Tarjeta de pedido con borde de color según estado -->
                        <div class="card shadow-sm border-0 border-start border-4 ${
                            pedido.status === 'pendiente' ? 'border-warning' : 'border-success'
                        }">
                            <div class="card-body py-3">
                                <div class="row align-items-center">
                                    <!-- Columna 1: ID del pedido -->
                                    <div class="col-md-2 text-center">
                                        <span class="text-muted small d-block">ID Pedido</span>
                                        <span class="fw-bold">#${pedido.id}</span>
                                    </div>

                                    <!-- Columna 2: Fecha del pedido -->
                                    <div class="col-md-3">
                                        <span class="text-muted small d-block">Fecha</span>
                                        <span class="small">${pedido.fecha}</span>
                                    </div>

                                    <!-- Columna 3: Lista de productos -->
                                    <div class="col-md-4">
                                        <span class="text-muted small d-block">Productos</span>
                                        <div class="small text-truncate">
                                            ${pedido.items.map(item => 
                                                `<span class="badge bg-light text-dark border me-1">${item.name}</span>`
                                            ).join('')}
                                        </div>
                                    </div>

                                    <!-- Columna 4: Total y estado -->
                                    <div class="col-md-3 text-end">
                                        <h5 class="mb-1 fw-bold text-success">
                                            $${pedido.total.toLocaleString()}
                                        </h5>
                                        <!-- Badge de estado con color dinámico -->
                                        <span class="badge ${
                                            pedido.status === 'pendiente' ? 'bg-warning text-dark' : 'bg-success'
                                        }">
                                            ${pedido.status.toUpperCase()}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>    
                `).join('')

            } catch (error) {
                /**
                 * Manejo de errores si falla la conexión
                 */
                console.error("Error al cargar pedidos ->", error)
                contenedor.innerHTML = `
                    <p class="text-danger text-center">
                        No pudimos cargar tus pedidos. Revisa la conexión.
                    </p>
                `
            }
        }
    }
}