// 1. AUTO-RELLENAR SI VIENE DE REGISTRO
window.onload = () => {
    const ultimoUsuario = localStorage.getItem('ultimoRegistro');
    if (ultimoUsuario) {
        document.getElementById('usuario').value = ultimoUsuario;
        // Opcional: limpiar la marca para que no aparezca siempre
        localStorage.removeItem('ultimoRegistro');
    }
};

// 2. LÓGICA DE INICIO DE SESIÓN
const btnIngresar = document.querySelector('.btn-ingresar');

// Cambiamos el comportamiento del botón (quitamos el onclick del HTML si es necesario)
btnIngresar.onclick = (e) => {
    e.preventDefault(); // Evita que redirija sin validar

    const userLog = document.getElementById('usuario').value;
    const passLog = document.getElementById('contrasena').value;

    const usuariosGuardados = JSON.parse(localStorage.getItem('usuarios')) || [];

    // Buscamos al usuario
    const usuarioValido = usuariosGuardados.find(u => u.nombre === userLog && u.contrasena === passLog);

    if (usuarioValido) {
        alert('Bienvenido a RoBanco, ' + usuarioValido.nombre);
        sessionStorage.setItem('usuarioActivo', JSON.stringify(usuarioValido));
        window.location.href = 'ingresar.html';
    } else {
        alert('Datos incorrectos. Por favor, regístrate si no tienes cuenta.');
    }
};