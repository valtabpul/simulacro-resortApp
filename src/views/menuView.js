import { cerrarSesion, obtenerIdUser } from "../utils/store.js"

export const menuView = () => {
    let productosData = []
    let carrito = []

    // 1. Lógica para pintar los productos del menú
    const mostrarProductos = (productos) => {
        const root = document.getElementById("contenedor-productos")
        root.innerHTML = productos.map(p => `
            <div class="col-md-4 mb-4">
                <div class="card h-100 shadow-sm">
                    <img src="./src/assets/img/${p.img}" loading="lazy" class="card-img-top" alt="${p.name}" style="height: 150px; object-fit: cover;">
                    <div class="card-body">
                        <h5 class="card-title text-capitalize">${p.name}</h5>
                        <p class="badge bg-secondary">${p.category}</p>
                        <p class="fw-bold text-success">$${p.price.toLocaleString()}</p>
                        <button class="btn btn-success btn-sm btn-agregar" data-id="${p.id}">
                            Agregar al pedido
                        </button>
                    </div>
                </div>
            </div>
        `).join('')
    }

    // 2. Lógica para actualizar la vista del carrito
    const updateCarrito = () => {
        const lista = document.getElementById("resumen-lista")
        const total = document.getElementById("total-cuenta")
        const btn = document.getElementById("btn-confirmar")

        if (carrito.length > 0) {
            const itemsAgrupado = carrito.reduce((x, p)=> {
                const encontrado = x.find(item => item.id === p.id)
                if(encontrado){
                    encontrado.cantidad++
                }else{
                    x.push({...p, cantidad: 1})
                }
                return x
            },[])
            lista.innerHTML = itemsAgrupado.map(p => `
                <div class="d-flex justify-content-between align-items-center mb-2">
                    <span class="small" >${p.cantidad} X ${p.name}</span>
                    <span class="fw"-bold >$${(p.price * p.cantidad).toLocaleString('es-CO')}</span>
                    <button 
                    class="btn btn-outline-danger btn-sm btn-quitar"
                    data-id="${p.id}">
                    ✕
                </button>
                </div>
            `).join('')
            const suma = carrito.reduce((sum, p) => sum + p.price, 0)
            total.innerHTML = `${suma.toLocaleString()}`
            btn.disabled = false
        } else {
            lista.innerHTML = `<p class="text-muted">No hay productos seleccionados.</p>`
            total.innerHTML = `$0`
            btn.disabled = true
        }
    }


    return {
        render: () => `
         <nav class="navbar navbar-expand-lg navbar-dark bg-dark mb-4 shadow">
            <div class="container">
                <a class="navbar-brand fw-bold">RestorApp</a>
                <a class ="navbar-brand fw-bold" href="#/perfilView">Perfil</a>
                <button type="button" id="btn-cerrar-sesion" class="btn btn-danger">Cerrar sesion</button>
               
            </div>
        </nav>
        <div class="container mt-4">
            <div class="row">
                <!-- 📋 Menú de productos -->
                <div class="col-md-8">
                    <h2 class="mb-3">Menú</h2>
                    <!-- Search Bar -->
                    <div class="mb-4">
                        <input type="text" class="form-control form-control-lg" id="buscador" placeholder="🔍 Search food...">
                    </div>
                    
                    <!-- Filter Buttons -->
                    <div class="btn-group mb-4 ">
                        <button type="button" class="btn btn-success rounded-pill me-2 btn-filtro" data-cat="todos">All</button>
                        <button type="button" class="btn btn-outline-success rounded-pill me-2 btn-filtro"  data-cat="burguers">🍔 Burgers</button>
                        <button type="button" class="btn btn-outline-success rounded-pill me-2 btn-filtro" data-cat="papas">🍟 Sides</button>
                        <button type="button" class="btn btn-outline-success rounded-pill btn-filtro"  data-cat="bebidas">🥤 Drinks</button>
                    </div>
                        <div class="row" id="contenedor-productos"></div>
                    </div>

                <!-- 🧾 Resumen del pedido -->
                <div class="col-md-4">
                    <div class="card p-3 border-dark sticky-top" style="top: 20px;">
                        <h4>Resumen del Pedido</h4>
                        <hr>

                        <div id="resumen-lista">
                            <p class="text-muted">No hay productos seleccionados.</p>
                        </div>

                        <hr>

                        <div class="d-flex justify-content-between fw-bold">
                            <span>Total:</span>
                            <span id="total-cuenta">$0</span>
                        </div>

                        <button id="btn-confirmar" class="btn btn-success w-100 mt-3" disabled>
                            Confirmar Pedido
                        </button>
                    </div>
                </div>

            </div>
        </div>
        `,

        cargarRender: async () => {

            try {
                const res = await fetch('http://localhost:3001/products')
                productosData = await res.json()
                mostrarProductos(productosData)
            } catch (error) {
                console.error("error al cargar los productos ", error)
            }


            const buscador = document.getElementById("buscador")
            buscador.addEventListener("input",(e)=>{
                const texto = e.target.value.toLowerCase()
                const filtrados = productosData.filter(p => p.name.toLowerCase().includes(texto))
                mostrarProductos(filtrados)
            })

            let categoriaActual = "todos"

            document.querySelectorAll(".btn-filtro").forEach(btn => {
                btn.addEventListener("click", (e) => {
                    categoriaActual = e.target.dataset.cat

                    document.querySelectorAll(".btn-filtro").forEach(b => {
                        b.classList.replace('btn-success','btn-outline-success')
                    })

                    e.target.classList.replace('btn-outline-success','btn-success')

                    const texto = buscador.value.toLowerCase()

                    const filtrados = productosData.filter(p =>
                        (categoriaActual === "todos" || p.category === categoriaActual) &&
                        p.name.toLowerCase().includes(texto)
                    )

                    mostrarProductos(filtrados)
                })
            })


            const btnCerrarsesion = document.getElementById("cerrar-sesion")

            btnCerrarsesion.addEventListener("click",(e)=>{
                e.preventDefault
                cerrarSesion()
            })


            document.getElementById("resumen-lista").addEventListener("click",(e)=>{

                const quitarProductos = e.target.closest(".btn-quitar")
                if(quitarProductos){
                    const id = quitarProductos.dataset.id
                    const index = carrito.findIndex(p => p.id == id)

                    if(index !== -1){
                        carrito.splice(index,1)
                        updateCarrito()
                    }
                }


            })



            document.getElementById("contenedor-productos").addEventListener("click", (e) => {
                if (e.target.classList.contains("btn-agregar")) {
                    const id = e.target.dataset.id
                    const producto = productosData.find(p => p.id == id)
                    carrito.push(producto)
                    updateCarrito()
                }
            })


            document.getElementById("btn-confirmar").addEventListener("click", async () => {
                const userId = obtenerIdUser()
                if (!userId) return alert("Debes iniciar sesión")

                const btn = document.getElementById("btn-confirmar");

    
                btn.disabled = true;
                btn.innerHTML = `
                <span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                Procesando pedido...
                `;

                const pedido = {
                    userId: parseInt(userId),
                    items: carrito,
                    total: carrito.reduce((sum, p) => sum + p.price, 0),
                    status: "pendiente",
                    fecha: new Date().toLocaleString()
                }

                try {
                    const res = await fetch('http://localhost:3001/orders', {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify(pedido)
                    })

                    if (res.ok) {
                        setTimeout(() => {
                            carrito = []
                            window.location.hash = "#/ordersView"
                        }, 2000);
                    }
                } catch (error) {
                    console.error("error en el servidor", error)
                }
            })
        }
    }
}