
import {loadCSS} from "../utils/loadCSS.js";
import {shopView} from "../views/shopView.js";
import {initShop} from "../controllers/shopController.js";


export function shopLayout(app){
    loadCSS("./src/css/shop.css")

    app.innerHTML = shopView()
    initShop()
}