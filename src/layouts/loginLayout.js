import { loadCSS } from "../utils/loadCSS.js";
import { loginView } from "../views/loginView.js";
import { initLogin } from "../controllers/loginController.js";

export function loginLayout(app) {

    console.log("loginLayout ejecutado");

    loadCSS("./src/css/styles.css");

    app.innerHTML = loginView();
    initLogin();

    console.log("Login renderizado correctamente");
}