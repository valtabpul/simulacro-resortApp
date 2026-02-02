// Importar servicios necesarios
import { authUser } from "../api/services/auth.service"  // Servicio para autenticar usuarios
import { inicioSesionLocal } from "../utils/store"       // Función para guardar sesión en localStorage

/**
 * VISTA DE LOGIN (INICIO DE SESIÓN)
 * Permite a los usuarios iniciar sesión en la aplicación
 * Valida credenciales y redirige según el rol del usuario
 */
export const loginView = () => ({

    /**
     * Función: render
     * Descripción: Retorna el HTML del formulario de login
     * Parámetros: ninguno
     * Retorna: String con el HTML completo del login
     */
    render: () => {
        return `
        <div class="container">
            <div class="row justify-content-center align-items-center min-vh-100">
                <div class="col-md-5">
                    <div class="card shadow">
                        <div class="card-body p-5">
                            <!-- Logo y título de la aplicación -->
                            <div class="text-center mb-4">
                                <div class="bg-success rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                                     style="width: 80px; height: 80px;">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="white" viewBox="0 0 24 24">
                                        <path d="M8.1 13.34l2.83-2.83L3.91 3.5a4.008 4.008 0 0 0 0 5.66l4.19 4.18zm6.78-1.81c1.53.71 3.68.21 5.27-1.38 1.91-1.91 2.28-4.65.81-6.12-1.46-1.46-4.2-1.1-6.12.81-1.59 1.59-2.09 3.74-1.38 5.27L3.7 19.87l1.41 1.41L12 14.41l6.88 6.88 1.41-1.41L13.41 13l1.47-1.47z"/>
                                    </svg>
                                </div>
                                <h1 class="h2 fw-bold">RestorApp</h1>
                                <p class="text-muted">Login to your account</p>
                            </div>
                            
                            <!-- Formulario de login -->
                            <form id="form-login">
                                <!-- Campo de Email -->
                                <div class="mb-3">
                                    <label for="email" class="form-label fw-semibold">Email Address</label>
                                    <input type="email" 
                                           class="form-control" 
                                           id="email-user" 
                                           placeholder="name@example.com">
                                </div>
                                
                                <!-- Campo de Contraseña -->
                                <div class="mb-3">
                                    <label for="password" class="form-label fw-semibold">Password</label>
                                    <input type="password" 
                                           class="form-control" 
                                           id="password" 
                                           placeholder="••••••••">
                                </div>
                                
                                <!-- Botón de envío -->
                                <button type="submit" class="btn btn-success w-100 py-2 fw-semibold">
                                    Sign In
                                </button>
                                
                                <!-- Link para registrarse -->
                                <p class="text-center mt-3 mb-0">
                                    <span class="text-muted">Don't have an account?</span>
                                    <a href="#/register" class="text-success text-decoration-none fw-semibold"> Sign up</a>
                                </p>
                            </form>
                            
                            <!-- Footer -->
                            <p class="text-center text-muted small mt-4 mb-0">RestorApp Academic Simulation</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        `
    },

    /**
     * Función: cargarRender
     * Descripción: Configura el event listener del formulario para manejar el login
     * Parámetros: ninguno
     * Retorna: void
     */
    cargarRender: () => {
        // Obtener referencia al formulario
        const formulario = document.getElementById('form-login')

        /**
         * Event handler para el envío del formulario
         * Parámetros:
         *   - e: Evento del formulario
         */
        formulario.onsubmit = async (e) => {
            // Prevenir el comportamiento por defecto (recarga de página)
            e.preventDefault()

            // Obtener valores de los campos y limpiar espacios
            const email = document.getElementById("email-user").value.trim()
            const password = document.getElementById("password").value

            /**
             * Validación: verificar que los campos no estén vacíos
             */
            if (!email || !password) {
                alert("No dejar espacios en blanco")
                return  // Detener ejecución si hay campos vacíos
            }

            try {
                /**
                 * Intentar autenticar al usuario
                 * authUser hace una petición al servidor para validar credenciales
                 * Parámetros: email, password
                 * Retorna: objeto user si las credenciales son correctas, null si no
                 */
                const user = await authUser(email, password)

                if (user) {
                    // Si el usuario existe y las credenciales son correctas
                    
                    // Guardar la sesión en localStorage
                    inicioSesionLocal(user)
                    
                    // Mostrar mensaje de bienvenida
                    alert("Bienvenid@ " + user.name)
                    
                    // Redirigir al dashboard
                    window.location.hash = "#/dashboard"
                    
                    /**
                     * NOTA: Esta línea está comentada pero muestra cómo se podría
                     * redirigir según el rol del usuario:
                     * - Admin → dashboard
                     * - Usuario normal → menuView
                     */
                    /* user.role === "admin" ? window.location.hash = "#/dashboard" : window.location.hash = "#/menuView" */
                    
                } else {
                    // Si las credenciales son incorrectas
                    alert("Datos incorrectos")
                }
                
            } catch (error) {
                // Capturar y loggear cualquier error durante el login
                console.log("error")
            }
        }
    }
})