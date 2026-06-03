import {router} from "../router.js";

export function initShop(){
    const btn = document.getElementById("logout")

    btn.addEventListener("click",() =>{
        localStorage.removeItem("usuario")
        window.location.hash = "#login"
        router()
    })
}

export async function renderProducts(){
    const container = document.getElementById("products-grid")

    //leo el json
    const response = await fetch(`http://localhost:3000/products`)
    const products = await response.json()
    console.log(products)

    //recorro los productos
    products.forEach(product =>{
        container.innerHTML += `
        
            <div class="product-card">

                <img src="${product.img}" alt="${product.nombre}">

                <h3>${product.name}</h3>

                <p>$ ${product.price}</p>

                <button class="addCarrito" data-id="${product.id}">
                    Agregar al carrito
                </button>

            </div>
        
        `
    })
    console.log("productos renderizados");
    initCartButtons(products)
}

function initCartButtons(products){

    console.log("initCartButtons ejecutado");
    const buttons = document.querySelectorAll(".addCarrito")
    console.log(buttons);

    buttons.forEach(button =>{

        button.addEventListener("click", () => {
            console.log("click funcionando");
            const productId = button.dataset.id
            console.log(productId)
            const productFound = products.find(product =>
               product.id === productId
            );
        console.log(productFound);
        addToCart(productFound)
        })

    })

}

function addToCart(product){

    let cart = JSON.parse(localStorage.getItem("cart")) || []

    cart.push(product)

    localStorage.setItem("cart", JSON.stringify(cart))
    alert("producto agregado")
    renderCart()
}

function renderCart(){
    const cartContainer = document.getElementById("cart1")

    const cart = JSON.parse(localStorage.getItem("cart")) || []
    cartContainer.innerHTML = ""
    cart.forEach(product =>{
        cartContainer.innerHTML += `
        
            <div class="cart-product">

                <h4>${product.name}</h4>

                <p>$${product.price}</p>

            </div>
        
        `
    })

}