// 1. Referenciamos el formulario mediante su ID
const formRegistro = document.getElementById('formRegistro');

formRegistro.addEventListener('submit', (e) => {
    // Evitamos que la página se recargue (comportamiento por defecto del form)
    e.preventDefault();

    // 2. Obtenemos los valores de los campos
    const nombre = document.getElementById('name').value;
    const correo = document.getElementById('Correo').value;
    const rut = document.getElementById('rut').value;
    const clave = document.getElementById('Clave').value;
    const confirmarClave = document.getElementById('ConfirmarClave').value;

    // 3. Validamos que las claves coincidan
    if (clave !== confirmarClave) {
        alert("⚠️ Las contraseñas no coinciden. Inténtalo de nuevo.");
        return;
    }

    // 4. Creamos el objeto usuario
    const nuevoUsuario = {
        nombre: nombre,
        correo: correo,
        rut: rut,
        contrasena: clave
    };

    // 5. Guardado en LocalStorage
    // Traemos la lista actual de usuarios (si no hay, creamos un array vacío)
    let usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];

    // Verificamos si el usuario ya existe por RUT
    const existe = usuarios.find(u => u.rut === rut);
    if (existe) {
        alert("❌ Este RUT ya está registrado.");
        return;
    }

    // Agregamos el nuevo usuario a la lista
    usuarios.push(nuevoUsuario);

    // Guardamos la lista actualizada
    localStorage.setItem('usuarios', JSON.stringify(usuarios));

    // 6. REDIRECCIÓN AL LOGIN
    alert("✅ ¡Usuario guardado con éxito! Ahora puedes iniciar sesión.");
    
    // Aquí pones el nombre de tu archivo de inicio de sesión (ej: login.html o index.html)
localStorage.setItem('ultimoRegistro', nombre);
window.location.href = 'banco.html';
});