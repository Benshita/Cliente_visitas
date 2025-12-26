// ⚠️ TU URL DE RENDER AQUÍ
const API_URL = 'https://proyecto-visitas-nghf.onrender.com/api/visitas/';

async function cargarVisitas() {
    const contenedor = document.getElementById('grid-visitas');
    
    // Feedback visual de carga
    contenedor.innerHTML = '<p style="text-align:center; width:100%;">Cargando datos...</p>';

    try {
        const respuesta = await fetch(API_URL);
        
        if (!respuesta.ok) {
            throw new Error('Error de conexión');
        }

        const visitas = await respuesta.json();

        // Limpiar contenedor
        contenedor.innerHTML = '';

        visitas.forEach(visita => {
            // Lógica para formatear fechas y estado
            const fechaIngreso = new Date(visita.fecha_ingreso).toLocaleString();
            const fechaSalida = visita.fecha_salida ? new Date(visita.fecha_salida).toLocaleString() : null;
            
            // Si tiene fecha de salida, está finalizado (Rojo), si no, activo (Verde)
            const claseEstado = fechaSalida ? 'finalizado' : 'activo';
            const textoEstado = fechaSalida ? '🔴 Finalizado' : '🟢 En curso';

            // Crear HTML de la tarjeta
            const tarjetaHTML = `
                <article class="tarjeta">
                    <h2>${visita.nombre_visitante}</h2>
                    <p class="rut">RUT: ${visita.rut}</p>
                    
                    <div class="info-estado">
                        <span class="estado ${claseEstado}">${textoEstado}</span>
                    </div>

                    <div class="fechas">
                        <p class="fecha"><strong>Ingreso:</strong> ${fechaIngreso}</p>
                        ${fechaSalida ? `<p class="fecha"><strong>Salida:</strong> ${fechaSalida}</p>` : ''}
                    </div>
                </article>
            `;
            
            contenedor.innerHTML += tarjetaHTML;
        });

    } catch (error) {
        console.error(error);
        contenedor.innerHTML = `<p style="color: red; text-align:center;">Error al cargar datos. Revisa la consola.</p>`;
    }
}

// Iniciar al cargar
cargarVisitas();