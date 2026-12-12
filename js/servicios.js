
/*
Declaración de la Función asíncrona
function suma(arg1, arg2) { //cuerpo de la función
  let a = arg*5;
  let b = arg*45;
  return a + b ;
}

// Llamada a la función (param1, param2)
getServicios(3, 56)
*/

async function cargarServicios() {
  // fetch --> leer archvo o llamada API
  //fetch('https://www.pccomponentes/ordenadores/portatiles') //idem petición o llamada API
  // el fetch es una promesa (datos que vendrán). El código se BLOQUEA
  //y se reciben en el then
  fetch('./data/servicios.json') //idem petición a la API (BD)
  .then( response => response.json() ) //convierte la respuesta en un objeto JS
  .then (servicios => { //función anónima de flecha que recibe el objeto JS
    // 1. Datos a inyectar en el DOM
    console.log(servicios);
    // 2. catalogo --> donde (elemento html) inyectar los datos
    const catalogo = document.getElementById('servicios');
    // 3. Recorro el array de servicios y por cada servicio creo un elemento html
    // Cómo inyecto
    servicios.forEach(servicio => {
      // Crear <article></article>
      const card = document.createElement('article')
      console.log(card);
      card.innerHTML =
        `
            <figure>
              <img src=${servicio.imagen} />
            </figure>
            <div>
              <h2>$(servicio.imagen)</h2>
              <p class="texto">$(servicio.descripcion)</p>
            </div>
        `;
      catalogo.appendChild(card);
    })
  })
}

cargarServicios();