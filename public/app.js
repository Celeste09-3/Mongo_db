const API_URL = 'http://localhost:3000/api/usuarios';

// Debug inicial
console.log(' app.js cargado correctamente');
console.log(' URL de API:', API_URL);

// Cargar usuarios al iniciar
document.addEventListener('DOMContentLoaded', function() {
    console.log(' DOM completamente cargado');
    console.log(' Buscando elementos del DOM...');
    
    const tbody = document.getElementById('usuariosBody');
    const form = document.getElementById('usuarioForm');
    
    console.log(' Tabla encontrada:', !!tbody);
    console.log(' Formulario encontrado:', !!form);
    
    if (tbody && form) {
        console.log(' Iniciando carga de usuarios...');
        cargarUsuarios();
    } else {
        console.error(' No se encontraron elementos del DOM');
        document.body.innerHTML = '<h1 style="color: red;">ERROR: No se pudo cargar la aplicación</h1>';
    }
});

// Manejar envío del formulario
document.getElementById('usuarioForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    console.log(' Formulario enviado');
    await guardarUsuario();
});

// Cargar usuarios
async function cargarUsuarios() {
    console.log(' Iniciando carga de usuarios desde:', API_URL);
    
    try {
        // Mostrar loading
        document.getElementById('usuariosBody').innerHTML = `
            <tr>
                <td colspan="5" class="loading">🔄 Cargando usuarios...</td>
            </tr>
        `;

        console.log(' Haciendo fetch a la API...');
        const response = await fetch(API_URL);
        
        console.log(' Response recibido. Status:', response.status);
        
        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status} - ${response.statusText}`);
        }
        
        const result = await response.json();
        console.log(' Datos JSON recibidos:', result);
        
        if (result.success) {
            console.log(` ${result.count} usuarios cargados exitosamente`);
            console.log(' Datos de usuarios:', result.data);
            mostrarUsuarios(result.data);
            actualizarEstadisticas(result.data);
        } else {
            throw new Error(`Error del servidor: ${result.message}`);
        }
    } catch (error) {
        console.error(' Error cargando usuarios:', error);
        document.getElementById('usuariosBody').innerHTML = `
            <tr>
                <td colspan="5" style="color: red; text-align: center; padding: 20px;">
                    Error: ${error.message}
                    <br><small>Revisa la consola para más detalles</small>
                </td>
            </tr>
        `;
    }
}

// Mostrar usuarios en la tabla
function mostrarUsuarios(usuarios) {
    console.log('🎨 Mostrando usuarios en tabla. Cantidad:', usuarios.length);
    
    const tbody = document.getElementById('usuariosBody');
    
    if (usuarios.length === 0) {
        console.log('📝 No hay usuarios para mostrar');
        tbody.innerHTML = `
            <tr>
                <td colspan="5" style="text-align: center; color: #6c757d; padding: 20px;">
                    📝 No hay usuarios registrados. ¡Agrega el primero!
                </td>
            </tr>
        `;
        return;
    }
    
    console.log('🛠️ Generando HTML para la tabla...');
    tbody.innerHTML = usuarios.map((usuario, index) => {
        console.log(`👤 Procesando usuario ${index + 1}:`, usuario.nombre);
        return `
        <tr>
            <td>
                <strong>${usuario.nombre}</strong>
                ${usuario.profesion ? `<br><small style="color: #666;">${usuario.profesion}</small>` : ''}
            </td>
            <td>${usuario.email}</td>
            <td><span style="background: #e3f2fd; padding: 4px 8px; border-radius: 12px;">${usuario.edad} años</span></td>
            <td>${usuario.ciudad}</td>
            <td class="actions">
                <button class="btn btn-success" onclick="editarUsuario('${usuario._id}')">
                    ✏️ Editar
                </button>
                <button class="btn btn-danger" onclick="eliminarUsuario('${usuario._id}')">
                    🗑️ Eliminar
                </button>
            </td>
        </tr>
        `;
    }).join('');
    
    console.log('✅ Tabla actualizada exitosamente');
}

// Actualizar estadísticas
function actualizarEstadisticas(usuarios) {
    console.log('📊 Actualizando estadísticas...');
    
    const totalUsuarios = document.getElementById('totalUsuarios');
    const avgEdad = document.getElementById('avgEdad');
    const totalCiudades = document.getElementById('totalCiudades');
    
    if (totalUsuarios) {
        totalUsuarios.textContent = usuarios.length;
        console.log('📈 Total usuarios:', usuarios.length);
    }
    
    if (usuarios.length > 0) {
        const promedioEdad = usuarios.reduce((sum, user) => sum + user.edad, 0) / usuarios.length;
        if (avgEdad) {
            avgEdad.textContent = Math.round(promedioEdad);
            console.log('📊 Edad promedio:', Math.round(promedioEdad));
        }
        
        const ciudadesUnicas = new Set(usuarios.map(user => user.ciudad));
        if (totalCiudades) {
            totalCiudades.textContent = ciudadesUnicas.size;
            console.log('🏙️ Ciudades únicas:', ciudadesUnicas.size);
        }
    }
}

// Guardar usuario
async function guardarUsuario() {
    const usuario = {
        nombre: document.getElementById('nombre').value.trim(),
        email: document.getElementById('email').value.trim().toLowerCase(),
        edad: parseInt(document.getElementById('edad').value),
        ciudad: document.getElementById('ciudad').value.trim(),
        profesion: document.getElementById('profesion').value.trim()
    };

    console.log('💾 Guardando usuario:', usuario);

    const userId = document.getElementById('userId').value;
    const url = userId ? `${API_URL}/${userId}` : API_URL;
    const method = userId ? 'PUT' : 'POST';

    try {
        const response = await fetch(url, {
            method: method,
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(usuario)
        });

        const result = await response.json();
        
        if (result.success) {
            alert(userId ? '✅ Usuario actualizado correctamente' : '✅ Usuario creado correctamente');
            limpiarForm();
            await cargarUsuarios();
        } else {
            alert(`❌ ${result.message}`);
        }
    } catch (error) {
        console.error('❌ Error guardando usuario:', error);
        alert('❌ Error de conexión con el servidor');
    }
}

// Editar usuario
async function editarUsuario(id) {
    console.log('✏️ Editando usuario:', id);
    try {
        const response = await fetch(`${API_URL}/${id}`);
        const result = await response.json();
        
        if (result.success) {
            const usuario = result.data;
            document.getElementById('userId').value = usuario._id;
            document.getElementById('nombre').value = usuario.nombre;
            document.getElementById('email').value = usuario.email;
            document.getElementById('edad').value = usuario.edad;
            document.getElementById('ciudad').value = usuario.ciudad;
            document.getElementById('profesion').value = usuario.profesion || '';
            
            alert('📝 Modo edición activado. Modifica los datos y guarda.');
        }
    } catch (error) {
        console.error('❌ Error cargando usuario:', error);
        alert('❌ Error cargando usuario');
    }
}

// Eliminar usuario
async function eliminarUsuario(id) {
    if (!confirm('¿Estás seguro de que quieres eliminar este usuario?\nEsta acción no se puede deshacer.')) {
        return;
    }

    console.log('🗑️ Eliminando usuario:', id);
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });

        const result = await response.json();
        
        if (result.success) {
            alert('✅ Usuario eliminado correctamente');
            await cargarUsuarios();
        } else {
            alert(`❌ ${result.message}`);
        }
    } catch (error) {
        console.error('❌ Error eliminando usuario:', error);
        alert('❌ Error eliminando usuario');
    }
}

// Limpiar formulario
function limpiarForm() {
    console.log('🔄 Limpiando formulario');
    document.getElementById('usuarioForm').reset();
    document.getElementById('userId').value = '';
}

console.log('🚀 app.js completamente cargado y listo');