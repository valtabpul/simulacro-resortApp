/**
 * Intenta autenticar un usuario contra el servidor JSON (json-server en localhost:3001).
 * Busca usuarios que coincidan con email y password y devuelve el objeto usuario
 * si encuentra uno, o `null` si no hay coincidencias o hubo un error.
 */
export const authUser = async (email, password) => {
    // Construimos la URL con query params para filtrar por email y password
    const url = `http://localhost:3001/users?email=${email}&password=${password}`

    try {
        const res = await fetch(url)

        // Si la respuesta no es OK (p. ej. 500 o 404) lanzamos excepción para manejarla abajo
        if (!res.ok) {
            throw new Error("Error al conectar al servidor")
        }

        // El servidor devuelve un array de usuarios que coinciden. Si hay al menos uno,
        // devolvemos el primer elemento; en caso contrario devolvemos null.
        const users = await res.json()
        return users.length > 0 ? users[0] : null
    } catch (error) {
        // Logueo de error para depuración; retornamos null para indicar fallo de autenticación
        console.error("error de autenticacion", error)
        return null
    }
}


/**
 * Crea un nuevo usuario en el servidor (POST a /users).
 * No devuelve valor; actualmente registra errores en consola si falla.
 *
 * @param {Object} user - Objeto usuario que se enviará al servidor (por ejemplo {name, email, password, role})
 */
export const crearUsuario = async (user) => {
    try {
        const res = await fetch("http://localhost:3001/users", {
            method: "POST",
            headers: {
                'Content-type': 'application/json'
            },
            body: JSON.stringify(user)
        })

        // Si la petición falla (status fuera del rango 2xx), lanzamos error para capturarlo
        if (!res.ok) {
            throw new Error("error peticion")
        }

        // Nota: podríamos devolver `await res.json()` para obtener el usuario creado
        // o manejar la respuesta en quien llame a esta función.

    } catch (error) {
        // Mensaje de error claro para depuración en desarrollo
        console.log("hubo un error en post", error)
    }
}