

export function loginView(){
    return ` <div class="container">

        <form id="loginForm">

            <h2>Iniciar Sesión</h2>

            <div class="input-group">
                <label>Correo</label>
                <input type="text" id="email" placeholder="Ingresa tu correo">
                <small id="emailError"></small>
            </div>

            <div class="input-group">
                <label>Contraseña</label>
                <input type="password" id="password" placeholder="Ingresa tu contraseña">
                <small id="passwordError"></small>
            </div>

            <button type="submit">Ingresar</button>

            <p id="successMessage"></p>

        </form>

    </div>`
}