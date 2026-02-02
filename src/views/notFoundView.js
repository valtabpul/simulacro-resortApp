/**
 * VISTA DE PÁGINA NO ENCONTRADA (404)
 * Se muestra cuando el usuario intenta acceder a una ruta que no existe
 * Es una vista muy simple que solo muestra un mensaje
 */
export const notFoundView = () => {
    return {
        /**
         * Función: render
         * Descripción: Retorna el HTML para la página de error 404
         * Parámetros: ninguno
         * Retorna: String con HTML básico
         */
        render: () => {
            return `<h1>Página no encontrada</h1>`
        },

        /**
         * Función: cargarRender
         * Descripción: Se ejecuta después de renderizar la vista
         *              En este caso no hace nada porque no hay interactividad
         * Parámetros: ninguno
         * Retorna: void
         */
        cargarRender: () => {
            // No hay lógica adicional para esta vista simple
        }
    }
}