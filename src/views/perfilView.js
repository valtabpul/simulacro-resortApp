// Importar todas las funciones necesarias del store
import { obtenerName, obtenerIdUser, obtenerEmail, obtenerRole, cerrarSesion } from "../utils/store"

/**
 * VISTA DE PERFIL DE USUARIO
 * Muestra la información personal del usuario y sus estadísticas:
 * - Nombre
 * - Email
 * - Rol
 * - Cantidad de pedidos realizados
 * - Total gastado
 */
export const perfilView = () => {
    // Obtener el nombre del usuario al cargar la vista
    const userName = obtenerName()

    return {
        /**
         * Función: render
         * Descripción: Retorna el HTML de la vista de perfil
         * Parámetros: ninguno
         * Retorna: String con HTML completo
         * 
         * NOTA: El nombre se pre-carga aquí porque se necesita en el render inicial
         */
        render: () => {
            return `
            <!-- Barra de navegación -->
            <nav class="navbar navbar-expand-lg navbar-dark bg-dark mb-4 shadow">
                <div class="container">
                    <a class="navbar-brand fw-bold">RestorApp</a>
                    <a class="navbar-brand fw-bold" href="#/menuView">Menu</a>
                    <button type="button" id="cerrar-sesion" class="btn btn-danger">Cerrar sesion</button>
                </div>
            </nav>

            <div class="container mt-5">
                <div class="row justify-content-center">
                    <div class="col-md-6">
                        <!-- Tarjeta de perfil -->
                        <div class="card shadow-lg border-0">
                            <!-- Cabecera de la tarjeta con información básica -->
                            <div class="card-header bg-dark text-white text-center py-4">
                                <!-- Ícono de perfil -->
                                <div class="mb-3">
                                    <i class="bi bi-person-circle" style="font-size: 4rem;"></i>
                                </div>
                                <!-- Nombre del usuario -->
                                <h3 id="perfil-nombre" class="mb-0 text-capitalize">${userName.name}</h3>
                                <!-- Badge del rol -->
                                <span id="perfil-rol" class="badge bg-primary"></span>
                            </div>

                            <!-- Cuerpo de la tarjeta con detalles -->
                            <div class="card-body p-4">
                                <!-- Email del usuario -->
                                <div class="mb-4">
                                    <label class="text-muted small d-block">Correo Electrónico</label>
                                    <h5 id="perfil-correo" class="fw-bold">---</h5>
                                </div>
                                
                                <!-- Estadísticas en dos columnas -->
                                <div class="row text-center bg-light rounded py-3">
                                    <!-- Columna 1: Cantidad de pedidos -->
                                    <div class="col-6 border-end">
                                        <label class="text-muted small d-block">Pedidos</label>
                                        <h4 id="cantidad" class="fw-bold text-dark">0</h4>
                                    </div>
                                    
                                    <!-- Columna 2: Total gastado -->
                                    <div class="col-6">
                                        <label class="text-muted small d-block">Total Gastado</label>
                                        <h4 id="total" class="fw-bold text-success">$0</h4>
                                    </div>
                                </div>

                                <!-- Botón para ver historial completo -->
                                <div class="mt-4 d-grid gap-2">
                                    <a href="#/orders" class="btn btn-outline-dark">
                                        <i class="bi bi-clock-history"></i> Ver historial completo
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            `
        },

        /**
         * Función: cargarRender
         * Descripción: Carga datos del usuario y sus estadísticas
         * Parámetros: ninguno
         * Retorna: Promise (función asíncrona)
         */
        cargarRender: async () => {
            /**
             * Obtener información del usuario desde localStorage
             * Estas funciones leen los datos guardados cuando el usuario inició sesión
             */
            const userId = obtenerIdUser()
            const nombre = obtenerName()
            const email = obtenerEmail()
            const role = obtenerRole()

            /**
             * Event listener para cerrar sesión
             */
            const logout = document.getElementById("cerrar-sesion")
            logout.addEventListener("click", (e) => {
                e.preventDefault()
                cerrarSesion()
            })

            /**
             * Actualizar información básica del usuario en el DOM
             */
            document.getElementById("perfil-nombre").innerText = `Hola, ${nombre}`
            document.getElementById("perfil-correo").innerText = `correo ${email}`
            document.getElementById("perfil-rol").innerText = ` ${role}`

            try {
                /**
                 * Obtener todos los pedidos del usuario para calcular estadísticas
                 * Se filtra por userId usando query string
                 */
                const res = await fetch(`http://localhost:3001/orders?userId=${userId}`)
                const pedidos = await res.json()

                /**
                 * Si el usuario tiene pedidos, calcular estadísticas
                 */
                if (pedidos.length > 0) {
                    // Mostrar cantidad de pedidos
                    document.getElementById("cantidad").innerHTML = pedidos.length

                    /**
                     * Calcular total gastado sumando el total de cada pedido
                     * reduce acumula todos los totales
                     */
                    const totalGastado = pedidos.reduce((sum, p) => sum + p.total, 0)

                    // Mostrar total gastado formateado
                    document.getElementById("total").innerText = `$${totalGastado.toLocaleString()}`
                }

            } catch (error) {
                /**
                 * Manejo de errores si falla la conexión con el servidor
                 */
                console.error("Error en servicio", error)
            }
        }
    }
}