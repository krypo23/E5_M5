// renderizarUsuarios: Función para mostrar los usuarios en el DOM
function renderizarUsuarios(usuarios) {
    const contenedor = document.getElementById('resultado');
    
    // limpiar el contenido previo del div de resultado.
    contenedor.innerHTML = '';

    // creo una lista desordenada
    const lista = document.createElement('ul');

    // recorrer el arreglo de usuarios
    usuarios.forEach(usuario => {
        // Creamos el elemento <li>
        const item = document.createElement('li');
        
        // Asignamos estilo visual dependiendo de si viene por XHR o Fetch (opcional, para visualización)
        // Pero aquí simplemente pondremos los datos
        item.innerHTML = `
            <h4>${usuario.name}</h4>
            <p>📧 ${usuario.email}</p>
            <p>🏙️ ${usuario.address.city}</p>
        `;
        
        // Agregamos el item a la lista
        lista.appendChild(item);
    });

    // 4. Agregamos la lista completa al contenedor principal
    contenedor.appendChild(lista);
}

// Parte 1 con  XMLHttpRequest 

const btnXHR = document.getElementById('cargar-xhr');
const contenedor = document.getElementById('resultado');   

btnXHR.addEventListener('click', () => {
    // 1. Crear la instancia
    const xhr = new XMLHttpRequest();

    // 2. Configurar (Método GET, URL, Asíncrono = true)
    xhr.open('GET', 'https://jsonplaceholder.typicode.com/users', true);

    // 3. Definir qué pasa cuando carga
    xhr.onload = function() {
        if (this.status === 200) {
            // Parsear la respuesta JSON
            const respuesta = JSON.parse(this.responseText);
            console.log("Datos recibidos vía XHR:", respuesta);
            
            // Llamamos a nuestra función de renderizado
            renderizarUsuarios(respuesta);
        } else {
            console.error("Error en la respuesta XHR");
        }
    };

    // 4. Manejo de errores de red
    xhr.onerror = function() {
        console.error("Error de red en XHR");
    };

    // 5. Enviar la petición
    xhr.send();
});


// PARTE 2: Fetch API 

const btnFetch = document.getElementById('cargar-fetch');

btnFetch.addEventListener('click', () => {
    // 1. Llamada a fetch
    fetch('https://jsonplaceholder.typicode.com/users')
        .then(response => {
            // validar respuesta
            if (!response.ok) {
                throw new Error('Error HTTP: ' + response.status);
            }
            // Retornamos la promesa de conversión a JSON
            return response.json();
        })
        .then(data => {
            // 3. Recibimos la data ya parseada
            console.log("Datos recibidos vía Fetch:", data);
            
            // Reutilizamos la MISMA función de renderizado. ¡Eso es código limpio!
            renderizarUsuarios(data);
        })
        .catch(error => {
            // 4. Captura de errores
            console.error("Hubo un problema con la petición Fetch:", error);
            document.getElementById('resultado').innerHTML = `<p style="color:red">Error: ${error.message}</p>`;
        });
});

// 
// PARTE 3: Consumir API de Giphy

const apiKey = 'MywkYzL6Iev71k0evjuKFZsWw7gHZIZb'; // <--- MI API KEY
const btnGiphy = document.getElementById('buscar-gif');
const inputGiphy = document.getElementById('gif-text');

btnGiphy.addEventListener('click', () => {
    const busqueda = inputGiphy.value;
    
    if (busqueda.trim() === '') {
        alert("Escribe algo para buscar");
        return;
    }

    // Construimos la URL con la API Key y la búsqueda
    const urlGiphy = `https://api.giphy.com/v1/gifs/search?api_key=${apiKey}&q=${busqueda}&limit=1`;

    fetch(urlGiphy)
        .then(response => response.ok ? response.json() : Promise.reject(response))
        .then(data => {
            const contenedorGif = document.getElementById('gif-resultado');
            contenedorGif.innerHTML = ''; // Limpiar anterior

            // La API de Giphy devuelve un array 'data', tomamos el primero [0]
            if (data.data.length > 0) {
                const urlImagen = data.data[0].images.original.url;
                
                // Crear y mostrar imagen
                const img = document.createElement('img');
                img.src = urlImagen;
                img.alt = busqueda;
                contenedorGif.appendChild(img);
            } else {
                contenedorGif.innerHTML = '<p>No se encontraron GIFs 😢</p>';
            }
        })
        .catch(err => console.error("Error obteniendo GIF:", err));
});