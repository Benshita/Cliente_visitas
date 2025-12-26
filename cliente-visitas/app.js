// ⚠️ IMPORTANTE: Pega aquí tu URL exacta de Render (sin espacios extra al final)
const API_URL = 'https://proyecto-visitas-nghf.onrender.com/api/visitas/';

async function cargarVisitas() {
    const contenedor = document.getElementById('grid-visitas');
    
    // Feedback visual de carga (para que el usuario sepa que algo pasa)
    contenedor.innerHTML = '<p style="text-align:center; width:100%;">Cargando datos...</p>';

    try {
        // 1. Pedir datos a la API
        const respuesta = await fetch(API_URL);
        
        // 2. Verificar si hubo error de conexión (ej: 404, 500)
        if (!respuesta.ok) {
            throw new Error(`Error de conexión: ${respuesta.status}`);
        }

        // 3. Convertir la respuesta a JSON
        const data = await respuesta.json();

        // --- 🛠️ LA CORRECCIÓN MÁGICA ---
        // Si Django usa paginación, la lista real viene dentro de "data.results".
        // Si no usa paginación, "data" es la lista directa.
        // Esta línea elige la correcta automáticamente:
        const listaVisitas = data.results ? data.results : data;

        // 4. Limpiar el contenedor antes de dibujar
        contenedor.innerHTML = '';

        // 5. Verificar si la lista está vacía
        if (listaVisitas.length === 0) {
            contenedor.innerHTML = '<p style="text-align:center; width:100%;">No hay visitas registradas.</p>';
            return;
        }

        // 6. Dibujar cada tarjeta
        listaVisitas.forEach(visita => {
            // Formatear fechas para que se vean bonitas
            const fechaIngreso = new Date(visita.fecha_ingreso).toLocaleString();
            // Si hay fecha de salida la mostramos, si no, es null
            const fechaSalida = visita.fecha_salida ? new Date(visita.fecha_salida).toLocaleString() : null;
            
            // Lógica visual: Rojo si ya salió, Verde si sigue ahí
            // (Si fechaSalida existe -> Finalizado. Si no -> Activo)
            const claseEstado = fechaSalida ? 'finalizado' : 'activo';
            const textoEstado = fechaSalida ? '🔴 Finalizado' : '🟢 En curso';

            // Crear el HTML de la tarjeta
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
            
            // Inyectar la tarjeta en el HTML
            contenedor.innerHTML += tarjetaHTML;
        });

    } catch (error) {
        console.error("Hubo un problema:", error);
        // Mostrar mensaje de error en la pantalla para no quedarse en blanco
        contenedor.innerHTML = `<p style="color: red; text-align:center; font-weight:bold;">
            Error al cargar datos. <br> 
            Revisa la consola (F12) para más detalles.
        </p>`;
    }
}

// Iniciar la carga apenas se abra la página
cargarVisitas();