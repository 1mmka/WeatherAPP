const form = document.getElementById('weatherForm');
const resultDiv = document.getElementById('result');

form.addEventListener('submit', async(e) => {
    e.preventDefault();

    const city = document.getElementById('cityInput').value;
    resultDiv.innerHTML = 'Loading ...';

    try {
        const response = await fetch(`/weather?city=${city}`);
        const data = await response.json();

        if (data.error) {
            resultDiv.innerHTML = data.error;
            return;
        }
        resultDiv.innerHTML = `
            <h2>${city}</h2>

            <p><strong>Temperature:</strong> ${data.weather.temperature} °C</p>
            <p><strong>Feels like:</strong> ${data.weather.feels_like} °C</p>
            <p><strong>Description:</strong> ${data.weather.description}</p>
            <p><strong>Wind speed:</strong> ${data.weather.wind_speed} m/s</p>
            <p><strong>Rain (3h):</strong> ${data.weather.rain_last_3h} mm</p>

            <p><strong>Coordinates:</strong>
            ${data.weather.coordinates.lat}, ${data.weather.coordinates.lon}</p>

            <hr>

            <h3>Country</h3>
            <p>${data.country.official_name}</p>
            <p>Region: ${data.country.region}</p>
            <img src="${data.country.flags.png}" alt="${data.country.flags.alt_message}">

            <hr>

            <h3>Sun</h3>
            <p>Sunrise: ${data.sun.sunrise}</p>
            <p>Sunset: ${data.sun.sunset}</p>
            <p>Day length: ${data.sun.day_length}</p>
        `;
    } catch (error) {
        resultDiv.innerHTML = 'Failed to load city data';
    }
});