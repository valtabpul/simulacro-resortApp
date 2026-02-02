// Importar utilidades y vistas
// `obtenerRole` y `verificarLogueo` son helpers que consultan el estado de sesión
// (por ejemplo desde localStorage) para saber si hay un usuario logueado y su rol.
import { obtenerRole, verificarLogueo } from "../utils/store.js"
// Importar las vistas; cada vista debe exportar una función que devuelve
// un objeto con métodos `render()` y `cargarRender()`.
import { notFoundView } from "../views/notFoundView.js"
import { loginView } from "../views/loginView.js"
import { registerView } from "../views/registerView.js"
import { dashboardView } from "../views/dashboardView.js"
import { menuView } from "../views/menuView.js"
import { ordersView } from "../views/ordersView.js"
import { perfilView } from "../views/perfilView.js"
import { estadisticasView } from "../views/estadisticasView.js"

// Mapa de rutas: key = hash de la URL, value = instancia de la vista.
// Se invoca cada fábrica de vista (p. ej. `loginView()`) para obtener el objeto
// con `render()` y `cargarRender()` que usaremos luego.
const routes = {
    "": loginView(),
    "#/login": loginView(),
    "#/register": registerView(),
    "#/dashboard": dashboardView(),
    "#/menuView": menuView(),
    "#/ordersView": ordersView(),
    "#/perfilView": perfilView(),
    "#/estadisticasView": estadisticasView()
}

export const router = async () => {
    // Elemento contenedor principal donde se inyectan las vistas
    const app = document.getElementById('app')

    // Comprueba si hay sesión iniciada (true/false)
    const isLogueo = verificarLogueo()

    // Obtiene el hash actual de la URL; si no existe, por defecto `#/login`
    const hash = window.location.hash || "#/login"

    // --- Protección de rutas privadas ---
    // Si el usuario no está logueado y accede a rutas que requieren sesión,
    // mostramos la vista de notFound (podrías cambiar esto por redirección al login).
    if ((hash == "#/dashboard" || hash == "#/menuView" || hash == "#/ordersView") && !isLogueo) {
        const notFound = notFoundView()
        app.innerHTML = notFound.render()
        await notFound.cargarRender()
        return
    }

    // Obtenemos el rol del usuario para aplicar reglas de acceso según rol
    const userRole = obtenerRole()

    // --- Reglas de redirección por rol ---
    if (isLogueo) {
        // Si el usuario es admin, no queremos que vea vistas de visitante;
        // redirigimos al dashboard.
        if ((hash == "#/menuView" || hash == "#/ordersView" || hash == "#/perfilView") && userRole == "admin") {
            window.location.hash = "#/dashboard"
            return
        // Si el usuario es visitante y está intentando acceder al dashboard,
        // lo redirigimos al menú principal de visitantes.
        } else if (hash == "#/dashboard" && userRole == "visitante") {
            window.location.hash = "#/menuView"
            return
        }
    }

    // --- Evitar páginas de login/register si ya está autenticado ---
    // Si el usuario ya inició sesión y accede a login o register, lo enviamos
    // al dashboard si es admin, o al menu si es visitante.
    if ((hash == "#/login" || hash == "#/register" || hash == "#/") && isLogueo) {
        window.location.hash = (userRole == "admin") ? "#/dashboard" : "#/menuView"
        return
    }

    // --- Renderizado final de la vista ---
    // Buscamos la vista en el mapa `routes`. Si existe, renderizamos su HTML y
    // ejecutamos su `cargarRender()` para enlazar eventos; si no existe, mostramos notFound.
    const vista = routes[hash]
    if (vista) {
        app.innerHTML = vista.render()
        await vista.cargarRender()
    } else {
        const notFound = notFoundView()
        app.innerHTML = notFound.render()
        await notFound.cargarRender()
    }
}