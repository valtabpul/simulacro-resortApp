import { obtenerRole, verificarLogueo } from "../utils/store.js"
import { notFoundView } from "../views/notFoundView.js"
import { loginView } from "../views/loginView.js"
import { registerView } from "../views/registerView.js"
import { dashboardView } from "../views/dashboardView.js"
import { menuView } from "../views/menuView.js"
import { ordersView } from "../views/ordersView.js"
import { perfilView } from "../views/perfilView.js"
import { estadisticasView } from "../views/estadisticasView.js"

const routes = {
    "":loginView(),
    "#/login":loginView(),
    "#/register":registerView(),
    "#/dashboard":dashboardView(),
    "#/menuView":menuView(),
    "#/ordersView":ordersView(),
    "#/perfilView":perfilView(),
    "#/estadisticasView":estadisticasView()
}

export const router = async() =>{
    const app = document.getElementById('app')
    const isLogueo = verificarLogueo()
    const hash = window.location.hash || "#/login"
    /*  */
    if((hash == "#/dashboard" || hash == "#/menuView" || hash == "#/ordersView") && !isLogueo){
        const notFound = notFoundView()
        app.innerHTML = notFound.render()
        await notFound.cargarRender()
        return
    }

    const userRole = obtenerRole()

    if(isLogueo){
        if((hash == "#/menuView" || hash == "#/ordersView" || hash == "#/perfilView") && userRole == "admin"){
            window.location.hash = "#/dashboard"
            return
        }else if(hash == "#/dashboard" && userRole == "visitante"){
            window.location.hash = "#/menuView"
            return
        }
    }

    if ((hash == "#/login" || hash == "#/register" || hash == "#/") && isLogueo){
        window.location.hash = (userRole == "admin") ? "#/dashboard" : "#/menuView"
        return
    } 

    const vista = routes[hash]
    if(vista){
        app.innerHTML = vista.render()
        await vista.cargarRender()
    }else{
        const notFound = notFoundView()
        app.innerHTML = notFound.render()
        await notFound.cargarRender()
    }
}