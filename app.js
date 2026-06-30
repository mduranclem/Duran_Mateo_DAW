document.getElementById('btnClima').addEventListener('click', function() {
    
    const inputCiudad = document.getElementById('ciudad').value.trim();
    const estado = document.getElementById('estado');
    const tarjeta = document.getElementById('tarjeta-clima');

    tarjeta.classList.add('oculta');
    estado.style.color = '#333'; 
    
    if (inputCiudad === '') {
        estado.style.color = '#e74c3c'; // Rojo para error
        estado.innerText = 'Por favor, ingresá una ciudad.';
        return;
    }

    estado.innerText = 'Consultando...';

    const urlGeocoding = `https://geocoding-api.open-meteo.com/v1/search?name=${inputCiudad}&count=1`;

    fetch(urlGeocoding)
        .then(function(respuesta) {
            
            if (!respuesta.ok) {
                throw new Error('Error de conexión al buscar la ciudad.');
            }
            return respuesta.json();
        })
        .then(function(datosGeo) {
            
            if (!datosGeo.results || datosGeo.results.length === 0) {
                throw new Error('Ciudad no encontrada');
            }

            // 
            const lat = datosGeo.results[0].latitude;
            const lon = datosGeo.results[0].longitude;
            const nombreOficial = datosGeo.results[0].name;

            const urlClima = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;

            // SEGUNDA PETICIÓN: Obtener el Clima (Retornamos el fetch para encadenarlo)
            return fetch(urlClima)
                .then(function(respuestaClima) {
                    if (!respuestaClima.ok) {
                        throw new Error('Error al obtener los datos del clima.');
                    }
                    return respuestaClima.json();
                })
                .then(function(datosClima) {
                    estado.innerText = ''; 
                    tarjeta.classList.remove('oculta'); // Mostramos la card

                    document.getElementById('nombre-ciudad').innerText = 'Clima en ' + nombreOficial;
                    document.getElementById('temp').innerText = datosClima.current_weather.temperature;
                    document.getElementById('viento').innerText = datosClima.current_weather.windspeed;
                    document.getElementById('codigo').innerText = datosClima.current_weather.weathercode;
                });
        })
        .catch(function(error) {
            estado.style.color = '#e74c3c'; 
            estado.innerText = error.message;
        });
});