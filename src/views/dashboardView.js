// Importar función para cerrar sesión desde el store
import { cerrarSesion } from "../utils/store.js"

/**
 * VISTA DEL DASHBOARD (PANEL DE ADMINISTRACIÓN)
 * Esta es la vista principal para administradores donde pueden:
 * - Ver todos los pedidos
 * - Filtrar pedidos por estado
 * - Cambiar el estado de los pedidos
 * - Eliminar pedidos
 */
export const dashboardView = () => {

    // Variable global que almacena todos los pedidos obtenidos del servidor
    let pedidosData = []

    /**
     * Función: tabla
     * Descripción: Renderiza la tabla de pedidos en el DOM
     * Parámetros:
     *   - pedidos: Array de objetos pedido que se mostrarán en la tabla
     * Retorna: void (no retorna nada, solo modifica el DOM)
     */
    const tabla = (pedidos) => {
        // Obtener el contenedor donde se mostrará la tabla
        const container = document.getElementById("tabla-pedidos")

        // Generar el HTML de las filas de la tabla mapeando cada pedido
        container.innerHTML = pedidos.map(p => `
            <tr class="align-middle">
                <!-- Columna ID del pedido -->
                <td><span class="fw-bold">#${p.id}</span></td>
                
                <!-- Columna Fecha del pedido -->
                <td><small>${p.fecha}</small></td>
                
                <!-- Columna Items: muestra badges con cada producto -->
                <td>
                    ${p.items.map(item => `<span class="badge bg-light text-dark border small">${item.name}</span>`).join(' ')}
                </td>
                
                <!-- Columna Total del pedido -->
                <td><span class="fw-bold text-success">$${p.total.toLocaleString()}</span></td>
                
                <!-- Columna Estado: select para cambiar el estado -->
                <td>
                    <select class="form-select form-select-sm select-estado" data-id="${p.id}">
                        <option value="pendiente" ${p.status === 'pendiente' ? 'selected' : ''}>Pendiente </option>
                        <option value="preparando" ${p.status === 'preparando' ? 'selected' : ''}>Preparando </option>
                        <option value="listo" ${p.status === 'listo' ? 'selected' : ''}>Listo</option>
                        <option value="entregado" ${p.status === 'entregado' ? 'selected' : ''}>Entregado </option>
                    </select>
                </td>
                
                <!-- Columna Acciones: botón para eliminar -->
                <td>
                    <button class="btn btn-danger btn-sm btn-abrir-modal" 
                        data-id="${p.id}" 
                        data-bs-toggle="modal" 
                        data-bs-target="#modalEliminar">
                        Eliminar orden
                    </button>
                </td>
            </tr>        
        `).join('')
    }

    return {
        /**
         * Función: render
         * Descripción: Retorna el HTML de la vista del dashboard
         * Parámetros: ninguno
         * Retorna: String con el HTML completo de la vista
         */
        render: () => ` 
         <!-- Barra de navegación -->
         <nav class="navbar navbar-expand-lg navbar-dark bg-dark mb-4 shadow">
            <div class="container">
                <a class="navbar-brand fw-bold">RestorApp</a>
                <a class ="navbar-brand fw-bold" href="#/estadisticasView">Estadisticas</a>
                <button type="button" id="btn-cerrar-sesion" class="btn btn-danger">Cerrar sesion</button>
            </div>
        </nav>
        
        <div class="container-fluid mt-4 px-4">
                <!-- Encabezado y botones de filtro -->
                <div class="d-flex justify-content-between align-items-center mb-4">
                    <h2><i class="bi bi-gear-fill"></i> Panel de Administración</h2>
                    
                    <!-- Grupo de botones para filtrar pedidos por estado -->
                    <div class="btn-group" role="group">
                        <button type="button" class="btn btn-outline-dark btn-filtro" data-estado="todos">Todos</button>
                        <button type="button" class="btn btn-outline-warning btn-filtro" data-estado="pendiente">Pendientes</button>
                        <button type="button" class="btn btn-outline-info btn-filtro" data-estado="preparando">En Cocina</button>
                        <button type="button" class="btn btn-outline-success btn-filtro" data-estado="listo">Listo</button>
                        <button type="button" class="btn btn-outline-success btn-filtro" data-estado="entregado">Entregados</button>
                    </div>
                </div>

                <!-- Tarjeta con la tabla de pedidos -->
                <div class="card shadow-sm border-0">
                    <div class="table-responsive">
                        <table class="table table-hover mb-0">
                            <thead class="table-dark">
                                <tr>
                                    <th>ID</th>
                                    <th>Fecha</th>
                                    <th>Items</th>
                                    <th>Total</th>
                                    <th>Estado</th>
                                    <th>Acciones</th>
                                </tr>
                            </thead>
                            <tbody id="tabla-pedidos">
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
            
            <!-- Modal de confirmación para eliminar pedidos -->
            <div class="modal fade" id="modalEliminar" tabindex="-1" aria-hidden="true">
                <div class="modal-dialog modal-dialog-centered">
                    <div class="modal-content">
                        <div class="modal-body text-center py-4" id="modal-contenido">
                            <i class="bi bi-exclamation-triangle text-danger" style="font-size: 3rem;"></i>
                            <h4 class="mt-3">¿Estás seguro?</h4>
                            <p class="text-muted">Esta acción no se puede deshacer.</p>
                            <div class="d-flex justify-content-center gap-2 mt-4">
                                <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancelar</button>
                                <button type="button" class="btn btn-danger" id="btn-confirmar-eliminar">Eliminar Pedido</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `,

        /**
         * Función: cargarRender
         * Descripción: Inicializa la vista, carga datos y configura event listeners
         * Parámetros: ninguno
         * Retorna: Promise (función asíncrona)
         */
        cargarRender: async () => {
            // Variable para almacenar el ID del pedido que se va a eliminar
            let idPedidoEliminar = null

            /**
             * Función interna: filtrarPedidos
             * Descripción: Filtra los pedidos según el estado seleccionado
             * Parámetros:
             *   - estado: String con el estado por el que filtrar ("todos", "pendiente", etc.)
             * Retorna: void
             */
            const filtrarPedidos = (estado) => {
                // Si el estado es "todos", mostrar todos los pedidos, sino filtrar
                const filtrados = estado === "todos"
                    ? pedidosData 
                    : pedidosData.filter(p => p.status === estado)

                // Actualizar la tabla con los pedidos filtrados
                tabla(filtrados)
            }

            /**
             * Función interna: cargarDatos
             * Descripción: Obtiene todos los pedidos del servidor mediante fetch
             * Parámetros: ninguno
             * Retorna: Promise
             */
            const cargarDatos = async () => {
                // Hacer petición GET al servidor
                const res = await fetch('http://localhost:3001/orders')
                
                // Convertir la respuesta a JSON
                pedidosData = await res.json()

                // Mostrar pedidos en orden inverso (más recientes primero)
                tabla(pedidosData.reverse())
            }

            // Cargar los pedidos al iniciar la vista
            await cargarDatos()

            // Event listener para los botones de filtro
            document.querySelectorAll(".btn-filtro").forEach(btn => {
                btn.addEventListener("click", (e) => filtrarPedidos(e.target.dataset.estado))
            })

            // Event listener para capturar qué pedido se quiere eliminar
            document.getElementById("tabla-pedidos").addEventListener("click", (e) => {
                const btn = e.target.closest(".btn-abrir-modal")
                
                if (btn) {
                    // Guardar el ID del pedido a eliminar
                    idPedidoEliminar = btn.dataset.id
                }
            })

            // Obtener referencias a elementos del modal
            const btnConfirmar = document.getElementById("btn-confirmar-eliminar")
            const modalContenido = document.getElementById("modal-contenido")

            // Event listener para confirmar la eliminación
            btnConfirmar.addEventListener("click", async () => {
                if (!idPedidoEliminar) return

                // Mostrar spinner de carga mientras se elimina
                modalContenido.innerHTML = `
                    <div class="py-5">
                        <div class="spinner-border text-danger" role="status" style="width: 3rem; height: 3rem;"></div>
                        <h5 class="mt-3">Eliminando pedido #${idPedidoEliminar}...</h5>
                    </div>
                `
                
                try {
                    // Simular delay de 2 segundos
                    await new Promise(resolve => setTimeout(resolve, 2000))

                    // Hacer petición DELETE al servidor
                    await fetch(`http://localhost:3001/orders/${idPedidoEliminar}`, {
                        method: 'DELETE'
                    })

                    // Cerrar el modal
                    const modalElement = document.getElementById("modalEliminar")
                    const modalInstance = bootstrap.Modal.getInstance(modalElement)
                    modalInstance.hide()

                    // Actualizar el array local eliminando el pedido
                    pedidosData = pedidosData.filter(p => p.id != idPedidoEliminar)
                    tabla(pedidosData)

                    // Recargar la página
                    location.reload()

                } catch (error) {
                    alert("Error al eliminar")
                    location.reload()
                }
            })

            // Event listener para el botón de cerrar sesión
            const logout = document.getElementById("btn-cerrar-sesion")
            logout.addEventListener("click", (e) => {
                e.preventDefault()
                cerrarSesion()
            })

            // Event listener para cambiar el estado de un pedido
            document.getElementById("tabla-pedidos").addEventListener("change", async (e) => {
                // Verificar si el elemento que cambió es un select de estado
                if (e.target.classList.contains("select-estado")) {
                    const id = e.target.dataset.id
                    const nuevoEstado = e.target.value

                    // Actualizar el estado en el servidor mediante PATCH
                    await fetch(`http://localhost:3001/orders/${id}`, {
                        method: "PATCH",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ status: nuevoEstado })
                    })

                    // Actualizar el estado en el array local
                    const pedidoIndex = pedidosData.findIndex(p => p.id == id)
                    if (pedidoIndex !== 1) {
                        pedidosData[pedidoIndex].status = nuevoEstado
                    }
                    tabla(pedidosData)
                }
            })
        }
    }
}