//Datos json:
const productosJSON = [
    {
        id:1,
        nombre: "Cafe Moka",
        precio: 70.00,
        descripcion: "Exquisto cafe con chocolate y crema",
        //imagen: "cafe moka.jpg"
        imagen: "/imagenes/A_small_cup_of_coffee.jpeg"
        
    },
    {
        id:2,
        nombre: "Te Verde",
        precio: 50.00,
        descripcion: "Hoja de te verde",
        imagen: "/imagenes/t_verde_beneficios_blog_versi_n_desktop.jpg"
    },
    {
        id:3,
        nombre: "Smoothie de Frutas",
        precio: 40.00,
        descripcion: "Mescla de Frutas",
        imagen: "/imagenes/CREMA-DE-YOGUR-Y-FRUTAS-FOTO-1.jpg"
    }
]
//Funcion principal
function mostrarProductos(){
    const contenedor = document.querySelector('#contenedor-productos')
    contenedor.innerHTML = ``;
    //recorrer
    productosJSON.forEach(productos => {
        //crear un elemento desde javascript se creara un contenedor div
        const card = document.createElement('div')
        //asignar al contendedor una clase
        card.classList.add('productos-card')
        //construir la tarjeta 
        card.innerHTML =  `
        <img src="${productos.imagen}" alt="${productos.nombre}" class="producto-imagen">
        <h2> ${productos.nombre}</h2>
        <p>${productos.descripcion}</p>
        <button data-id="${productos.id}">Agregar al carrito</button>
        `
        //inserta el nuevo elemento a la tarjeta
        contenedor.appendChild(card);
    })
}
//llamar a la funcion
mostrarProductos();