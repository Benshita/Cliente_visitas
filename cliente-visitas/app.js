// ⚠️ TU URL DE RENDER AQUÍ (Sin espacios al final)
const API_URL = 'https://proyecto-visitas-nghf.onrender.com/api/visitas/';

async function cargarVisitas() {
    const contenedor = document.getElementById('grid-visitas');
    
    // Indicador de carga
    contenedor.innerHTML = '<p class="cargando">📡 Conectando con el servidor...</p>';

    try {
        const respuesta = await fetch(API_URL);
        
        if (!respuesta.ok) {
            throw new Error(`Error del Servidor: ${respuesta.status}`);
        }

        const data = await respuesta.json();

        // 1. DETECTOR INTELIGENTE DE DATOS
        // Si viene paginado (Django default), usa .results. Si no, usa data directo.
        const listaVisitas = data.results ? data.results : data;

        // 2. LÓGICA DE ESTADÍSTICAS (El requisito de "Análisis")
        const total = listaVisitas.length;
        // Filtramos las que NO tienen fecha de salida (siguen adentro)
        const activas = listaVisitas.filter(v => v.fecha_salida === null).length;
        // Calculamos las finalizadas
        const finalizadas = total - activas;

        // 3. ACTUALIZAR EL DASHBOARD (Números grandes)
        document.getElementById('total-visitas').innerText = total;
        document.getElementById('visitas-activas').innerText = activas;
        document.getElementById('visitas-salida').innerText = finalizadas;

        // 4. LIMPIEZA Y RENDERIZADO DE TARJETAS
        contenedor.innerHTML = '';

        if (listaVisitas.length === 0) {
            contenedor.innerHTML = '<p class="cargando">No hay visitas registradas hoy.</p>';
            return;
        }

        listaVisitas.forEach(visita => {
            const fechaIngreso = new Date(visita.fecha_ingreso).toLocaleString();
            const fechaSalida = visita.fecha_salida ? new Date(visita.fecha_salida).toLocaleString() : null;
            
            const claseEstado = fechaSalida ? 'finalizado' : 'activo';
            const textoEstado = fechaSalida ? '🔴 Finalizado' : '🟢 En curso';

            const tarjetaHTML = `
                <article class="tarjeta">
                    <div class="tarjeta-header">
                        <h2>${visita.nombre_visitante}</h2>
                        <span class="estado ${claseEstado}">${textoEstado}</span>
                    </div>
                    <p class="rut">🆔 ${visita.rut}</p>
                    
                    <div class="fechas">
                        <p class="fecha"><strong>📥 Entrada:</strong> ${fechaIngreso}</p>
                        ${fechaSalida ? `<p class="fecha"><strong>📤 Salida:</strong> ${fechaSalida}</p>` : ''}
                    </div>
                </article>
            `;
            contenedor.innerHTML += tarjetaHTML;
        });

    } catch (error) {
        console.error(error);
        contenedor.innerHTML = `<div style="text-align:center; color: #ef4444;">
            <h3>⚠️ Error de Conexión</h3>
            <p>No se pudo cargar la data. Revisa que el Backend en Render esté activo.</p>
        </div>`;
    }
}

// Iniciar
cargarVisitas();