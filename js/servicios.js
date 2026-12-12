// 1. DEFINICIÓN: Creamos la función asíncrona (no se ejecuta hasta que la llamemos abajo)
async function cargarServicios() {

  // 2. PETICIÓN: Leemos el archivo JSON local (la ruta es relativa al index.html)
  fetch('./data/servicios.json')

    // 3. CONVERSIÓN: Transformamos la respuesta recibida en datos que JS entiende (array de objetos)
    .then(response => response.json())

    // 4. MANIPULACIÓN: Ya tenemos la lista 'servicios' lista para recorrerla
    .then(servicios => {

      // Buscamos en el HTML el contenedor vacío donde irán las tarjetas
      const catalogo = document.getElementById('servicios');

      // Recorremos cada servicio del JSON uno por uno
      servicios.forEach(servicio => {

        // Creamos una etiqueta <article> nueva en memoria
        const card = document.createElement('article');

        // Rellenamos el HTML usando comillas invertidas (`) y llaves (${}) para las variables
        card.innerHTML = `
        <figure>
          <img src="${servicio.imagen}" alt="${servicio.nombre}" />
        </figure>
        <div>
          <h2>${servicio.nombre}</h2>
          <p class="texto">${servicio.descripcion}</p>
        </div>
      `;

        // Insertamos la tarjeta terminada dentro del <section id="servicios"> en la web
        catalogo.appendChild(card);
      });
    });
}

// 5. EJECUCIÓN: Llamamos a la función para que arranque todo el proceso
cargarServicios();
