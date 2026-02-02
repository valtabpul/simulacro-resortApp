/**
 * Helpers para guardar/leer información mínima de sesión en localStorage.
 * Este módulo no realiza validaciones; solo encapsula las claves usadas.
 */

/**
 * Guarda los datos esenciales del usuario en `localStorage` cuando inicia sesión.
 * No modifica la lógica de la aplicación; solo escribe las claves usadas por el resto
 * del proyecto.
 *
 *
 */
export const inicioSesionLocal = (user) => {
    localStorage.setItem("user-id", user.id)
    localStorage.setItem("user-role", user.role)
    localStorage.setItem("email-user", user.email)
    // Guardamos el nombre limpiando espacios; si no existe, almacenamos cadena vacía.
    localStorage.setItem("user-name", (user.name || '').trim())
}


/**
 * Cierra la sesión: borra todo el `localStorage`, redirige al hash de login
 * y recarga la página para asegurar que se limpia el estado de la aplicación.
 */
export const cerrarSesion = () => {
    localStorage.clear()
    window.location.hash = "#/login"
    window.location.reload()
}


/**
 * Devuelve el id del usuario almacenado en localStorage, o `null` si no existe.
 * @returns {string|null}
 */
export const obtenerIdUser = () => {
    return localStorage.getItem("user-id")
}


/**
 * Devuelve el nombre del usuario (ya almacenado) o `null`.
 * @returns {string|null}
 */
export const obtenerName = () => {
    return localStorage.getItem("user-name")
}


/**
 * Devuelve el email del usuario almacenado o `null`.
 * @returns {string|null}
 */
export const obtenerEmail = () => {
    return localStorage.getItem("email-user")
}


/**
 * Comprueba si existe un rol en localStorage. Se usa como indicador simple
 * de que hay una sesión iniciada. Devuelve `true` si hay rol, `false` en caso contrario.
 * @returns {boolean}
 */
export const verificarLogueo = () => {
    return localStorage.getItem("user-role") !== null
}


/**
 * Devuelve el rol del usuario (por ejemplo "admin" o "visitante") o `null` si no hay sesión.
 * @returns {string|null}
 */
export const obtenerRole = () => {
    return localStorage.getItem("user-role")
}