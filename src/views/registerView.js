import { crearUsuario } from "../api/services/auth.service.js"

export const registerView = () =>({
    render: () =>{
    return `
    <div class="container">
        <div class="row justify-content-center align-items-center min-vh-100">
            <div class="col-md-5">
                <div class="card shadow">
                    <div class="card-body p-5">
                        <div class="text-center mb-4">
                            <div class="bg-success rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style="width: 80px; height: 80px;">
                                <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="white" viewBox="0 0 24 24">
                                    <path d="M8.1 13.34l2.83-2.83L3.91 3.5a4.008 4.008 0 0 0 0 5.66l4.19 4.18zm6.78-1.81c1.53.71 3.68.21 5.27-1.38 1.91-1.91 2.28-4.65.81-6.12-1.46-1.46-4.2-1.1-6.12.81-1.59 1.59-2.09 3.74-1.38 5.27L3.7 19.87l1.41 1.41L12 14.41l6.88 6.88 1.41-1.41L13.41 13l1.47-1.47z"/>
                                </svg>
                            </div>
                            <h1 class="h2 fw-bold">RestorApp</h1>
                            <p class="text-muted">Create your account</p>
                        </div>
                        
                        <form>                            
                            <div class="mb-3">
                                <label for="username" class="form-label fw-semibold">Username</label>
                                <input type="text" class="form-control" id="user-name" placeholder="johndoe">
                            </div>
                            
                            <div class="mb-3">
                                <label for="register-email" class="form-label fw-semibold">Email Address</label>
                                <input type="email" class="form-control" id="register-email" placeholder="name@example.com">
                            </div>
                            
                            <div class="mb-3">
                                <label for="register-password" class="form-label fw-semibold">Password</label>
                                <input type="password" class="form-control" id="register-password" placeholder="••••••••">
                            </div>
                            
                            <div class="mb-3">
                                <label for="confirm-password" class="form-label fw-semibold">Confirm Password</label>
                                <input type="password" class="form-control" id="confirmPassword" placeholder="••••••••">
                            </div>
                            <div class="mb-3">
                                <label for="role" class="form-label fw-semibold">Select Role</label>
                                <select class="form-select" id="role">
                                    <option value="" selected>Choose a role...</option>
                                    <option value="visitante">visitante</option>
                                    <option value="admin">Admin</option>
                                </select>
                            </div>
                            
                            <button type="submit" id="btn-register" class="btn btn-success w-100 py-2 fw-semibold">Sign Up</button>
                            
                            <p class="text-center mt-3 mb-0">
                                <span class="text-muted">Already have an account?</span>
                                <a href="#/login" class="text-success text-decoration-none fw-semibold"> Sign in</a>
                            </p>


                        </form>
                        
                        <p class="text-center text-muted small mt-4 mb-0">RestorApp Academic Simulation</p>
                    </div>
                </div>
            </div>
        </div>
    </div>   
    `
    },
    cargarRender: ()=>{
        const btnRegistro = document.getElementById("btn-register")
        btnRegistro.onclick = async (e)=>{
            e.preventDefault()

            const nameUser = document.getElementById('user-name').value
            const emailUser = document.getElementById('register-email').value
            const passUser = document.getElementById('register-password').value
            const confirmPassword = document.getElementById('confirmPassword').value
            const role = document.getElementById("role").value

            if(!nameUser || !emailUser || !passUser || !confirmPassword){
                alert("Los campos no pueden estar vacios")
                return
            }

            if(!role || role == ""){
                alert("escoge un rol")
                return
            }

            if(passUser !== confirmPassword){
                alert("La contraseña no coincide")
                return
            }

            const nuevoUser = {
                name:nameUser.trim(),
                email:emailUser,
                password:passUser,
                role:role
            }

        await crearUsuario(nuevoUser)

        alert("se creo con exito")
        window.location.hash = "#/login"
        }
    }
})