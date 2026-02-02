// Importar función para cerrar sesión
import { cerrarSesion } from "../utils/store.js"

/**
 * VISTA DE ESTADÍSTICAS
 * Muestra métricas importantes del negocio:
 * - Ganancias totales
 * - Número total de órdenes
 * - Número total de clientes
 * - Directorio de todos los usuarios registrados
 */
export const estadisticasView = () => ({

    /**
     * Función: render
     * Descripción: Retorna el HTML de la vista de estadísticas
     * Parámetros: ninguno
     * Retorna: String con el HTML completo
     */
    render: () => {
        return `
            <!-- Barra de navegación -->
            <nav class="navbar navbar-expand-lg navbar-dark bg-dark mb-4 shadow">
                <div class="container">
                    <a class="navbar-brand fw-bold">RestorApp</a>
                    <a class="navbar-brand fw-bold" href="#/dashboard">Dashboard </a>
                    <button type="button" id="btn-cerrar-sesion" class="btn btn-danger">Cerrar sesion</button>
                </div>
            </nav>
            
            <div class="container-fluid mt-4 px-4">
                <!-- Tarjetas de estadísticas principales -->
                <div class="row mb-4">
                    <!-- Tarjeta 1: Ganancias Totales -->
                    <div class="col-md-4">
                        <div class="card shadow-sm border-0 text-white p-3">
                            <label class="text-muted small d-block text-uppercase fw-bold">Ganancias Totales</label>
                            <h2 id="total-ganancias" class="fw-bold text-success">$0</h2>
                        </div>
                    </div>
                    
                    <!-- Tarjeta 2: Órdenes Totales -->
                    <div class="col-md-4">
                        <div class="card shadow-sm border-0 p-3">
                            <label class="text-muted small d-block text-uppercase fw-bold">Órdenes Totales</label>
                            <h2 id="total-ordenes" class="fw-bold text-dark">0</h2>
                        </div>
                    </div>
                    
                    <!-- Tarjeta 3: Total de Clientes -->
                    <div class="col-md-4">
                        <div class="card shadow-sm border-0 p-3">
                            <label class="text-muted small d-block text-uppercase fw-bold">Nuestros Clientes</label>
                            <h2 id="total-clientes" class="fw-bold text-primary">0</h2>
                        </div>
                    </div>
                </div>

                <!-- Título del panel -->
                <div class="d-flex justify-content-between align-items-center mb-4">
                    <h2><i class="bi bi-gear-fill"></i> Panel de Administración</h2>
                </div>

                <!-- Sección de directorio de clientes -->
                <div class="mt-5 mb-4">
                    <h3><i class="bi bi-people-fill"></i> Directorio de Clientes</h3>
                </div>
                
                <!-- Tabla de usuarios -->
                <div class="card shadow-sm border-0 mb-5">
                    <div class="table-responsive">
                        <table class="table table-hover mb-0">
                            <thead class="table-light">
                                <tr>
                                    <th>Nombre</th>
                                    <th>Email</th>
                                    <th>Rol</th>
                                </tr>
                            </thead>
                            <tbody id="tabla-usuarios">
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        `
    },

    /**
     * Función: cargarRender
     * Descripción: Carga los datos del servidor y actualiza las estadísticas
     * Parámetros: ninguno
     * Retorna: Promise (función asíncrona)
     */
    cargarRender: async () => {
        // Obtener referencias a los elementos del DOM
        const tablaUsers = document.getElementById("tabla-usuarios")
        const ganancias = document.getElementById("total-ganancias")
        const totalOrdenes = document.getElementById("total-ordenes")
        const totalClientes = document.getElementById("total-clientes")

        try {
            /**
             * Promise.all ejecuta múltiples peticiones en paralelo
             * Esto es más eficiente que hacer las peticiones una tras otra
             */
            const [resPedidos, resUsers] = await Promise.all([
                fetch('http://localhost:3001/orders'),   // Obtener todos los pedidos
                fetch('http://localhost:3001/users')     // Obtener todos los usuarios
            ])

            // Convertir las respuestas a JSON
            const pedidos = await resPedidos.json()
            const users = await resUsers.json()

            /**
             * Calcular ganancias totales usando reduce
             * - reduce recorre el array y acumula valores
             * - x es el acumulador (empieza en 0)
             * - p es cada pedido
             * - Se suma el total de cada pedido al acumulador
             */
            const gananciasTotales = pedidos.reduce((x, p) => x + (Number(p.total) || 0), 0)

            // Actualizar las tarjetas con los datos calculados
            ganancias.textContent = `$${gananciasTotales.toLocaleString()}`
            totalOrdenes.textContent = pedidos.length
            totalClientes.textContent = users.length

            /**
             * Renderizar la tabla de usuarios
             * - map convierte cada usuario en una fila HTML
             * - join('') une todas las filas en un solo string
             */
            tablaUsers.innerHTML = users.map(u => `
                <tr class="align-middle">
                    <!-- Columna Nombre con icono -->
                    <td class="text-capitalize">
                        <div class="d-flex align-items-center">
                            <i class="bi bi-person-circle me-2 fs-5 text-secondary"></i>
                            <span class="fw-bold">${u.name}</span>
                        </div>
                    </td>
                    
                    <!-- Columna Email -->
                    <td>${u.email}</td>
                    
                    <!-- Columna Rol con badge de color según el rol -->
                    <td>
                        <span class="badge ${u.role === 'admin' ? 'bg-danger' : 'bg-info'} text-uppercase">
                            ${u.role}
                        </span>
                    </td>
                </tr>
            `).join('')

        } catch (error) {
            // Manejo de errores si falla la conexión al servidor
            console.error("Error cargando estadísticas:", error);
            
            // Mostrar mensaje de error en la tabla si existe el elemento
            if (tablaUsers) {
                tablaUsers.innerHTML = `
                    <tr>
                        <td colspan="3" class="text-danger text-center">
                            Error al conectar con el servidor
                        </td>
                    </tr>
                `
            }
        }

        /**
         * Event listener para cerrar sesión
         * - ?. es optional chaining: solo ejecuta si el elemento existe
         * - Previene errores si el botón no está en el DOM
         */
        document.getElementById("btn-cerrar-sesion")?.addEventListener("click", () => cerrarSesion());
    }
})