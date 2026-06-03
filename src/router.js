import { loginLayout } from "./layouts/loginLayout.js";
import { shopLayout } from "./layouts/shopLayout.js";
import {initShop, renderProducts} from "./controllers/shopController.js";

const app = document.getElementById("app");

export function router() {

    console.log("router ejecutado:", window.location.hash);

    const user = JSON.parse(localStorage.getItem("usuario"));
    const route = window.location.hash;

    console.log("user:", user);
    console.log("route:", route);

    // LOGIN
    if (!user) {

        if(route !== "#login"){
            window.location.hash = "#login"
            return;
        }
        loginLayout(app);
        return;
    }

    // SHOP
    if (route === "#shop") {
        shopLayout(app);
        renderProducts()

        initShop()
        return;
    }

    window.location.hash = "#shop";
}