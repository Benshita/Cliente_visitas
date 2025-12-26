// ⚠️ REEMPLAZA CON TU URL REAL DE RENDER
const API_URL = 'https://proyecto-visitas-nghf.onrender.com/api/visitas/';

async function cargarVisitas() {
    const contenedor = document.getElementById('grid-visitas');
    
    // Mostrar estado de carga animado
    contenedor.innerHTML = `
        <div class="loading-state">
            <div class="spinner"></div>
            <p>Sincronizando datos con el servidor...</p>
        </div>
    `;

    try {
        const respuesta = await fetch(API_URL);
        
        if (!respuesta.ok) throw new Error(`Error API: ${respuesta.status}`);

        const data = await respuesta.json();
        
        // Detector de paginación inteligente
        const listaVisitas = data.results ? data.results : data;

        // --- LÓGICA DE ESTADÍSTICAS ---
        const total = listaVisitas.length;
        const activas = listaVisitas.filter(v => v.fecha_salida === null).length;
        const finalizadas = total - activas;

        // Actualizar el panel de números con animación simple
        animarNumero('total-visitas', total);
        animarNumero('visitas-activas', activas);
        animarNumero('visitas-salida', finalizadas);

        // --- RENDERIZADO DE LA LISTA ---
        contenedor.innerHTML = '';

        if (listaVisitas.length === 0) {
            contenedor.innerHTML = `
                <div class="empty-state">
                    📭 No hay registros de visitas para mostrar hoy.
                </div>`;
            return;
        }

        listaVisitas.forEach(visita => {
            const fechaIngreso = new Date(visita.fecha_ingreso).toLocaleString();
            const fechaSalida = visita.fecha_salida ? new Date(visita.fecha_salida).toLocaleString() : null;
            
            const claseEstado = fechaSalida ? 'finished' : 'active';
            const textoEstado = fechaSalida ? 'Finalizado' : 'En curso';

            // NUEVO HTML MÁS LIMPIO PARA LAS TARJETAS
            const tarjetaHTML = `
                <article class="visit-card">
                    <div class="card-header">
                        <div>
                            <h2>${visita.nombre_visitante}</h2>
                            <p class="rut">🆔 ${visita.rut}</p>
                        </div>
                        <span class="status-badge ${claseEstado}">${textoEstado}</span>
                    </div>
                    
                    <div class="card-body">
                        <div class="date-row">
                            <span class="icon">📥</span>
                            <span><strong>Entrada:</strong> ${fechaIngreso}</span>
                        </div>
                        ${fechaSalida ? `
                        <div class="date-row">
                            <span class="icon">📤</span>
                            <span><strong>Salida:</strong> ${fechaSalida}</span>
                        </div>` : ''}
                    </div>
                </article>
            `;
            contenedor.innerHTML += tarjetaHTML;
        });

    } catch (error) {
        console.error(error);
        contenedor.innerHTML = `
            <div class="error-state">
                ❌ <strong>Error de Conexión</strong><br>
                No se pudo comunicar con el servidor. Intenta recargar.
            </div>`;
        // Resetear números en caso de error
        document.getElementById('total-visitas').innerText = '--';
    }
}

// Función auxiliar para un efecto visual al cambiar los números
function animarNumero(id, valorFinal) {
    const elemento = document.getElementById(id);
    elemento.innerText = valorFinal;
    // Aquí se podría agregar una animación de conteo más compleja si se desea
}

// Iniciar la aplicación
cargarVisitas();