const express = require("express");
const app = express();

app.use(express.static("public"));

const WEATHER_API_KEY = "e88b90ef60ba218b3a5558de54475678";

app.get("/weather", async (req, res) => {
    try {
        const city = req.query.city;
        if (!city) {
            return res.status(400).json({
                error: "City not found",
            });
        }


        // Weather API
        const weatherURL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${WEATHER_API_KEY}`;

        const weatherResponse = await fetch(weatherURL);
        if (!weatherResponse.ok) {
            return res.status(weatherResponse.status).json({
                error: "Failed to fetch weather",
            });
        }
        const weatherData = await weatherResponse.json();

        // Take Country Code
        const countryCode = weatherData.sys.country;
        if (!countryCode) {
            return res.status(502).json({
                error: "Country code not found in weather response",
            });
        }


        // REST Countries API
        const countryURL = `https://restcountries.com/v3.1/alpha/${countryCode}`;

        const countryResponse = await fetch(countryURL);
        if (!countryResponse.ok) {
            return res.status(countryResponse.status).json({
                error: "Failed to fetch country",
            })
        }
        const countryData = await countryResponse.json();
        const country = countryData[0]


        // Sunrise-Sunset API
        const sunURL = `https://api.sunrise-sunset.org/json?lat=${weatherData.coord.lat}&lng=${weatherData.coord.lon}&date=today`;

        const sunResponse = await fetch(sunURL);
        if (!sunResponse.ok) {
            return res.status(sunResponse.status).json({
                error: "Failed to fetch sunrise/sunset data"
            });
        }
        const sunData = await sunResponse.json();


        const result = {
            weather: {
                temperature: weatherData.main.temp,
                feels_like: weatherData.main.feels_like,
                description: weatherData.weather[0].description,
                coordinates: {
                    lat: weatherData.coord.lat,
                    lon: weatherData.coord.lon
                },
                wind_speed: weatherData.wind.speed,
                country_code: countryCode,
                rain_last_3h: weatherData.rain?.["3h"] || 0
            },
            country: {
                official_name: country.name.official,
                region: country.region,
                maps: {
                    google: country.maps.googleMaps,
                },
                flags: {
                    png: country.flags.png,
                    alt_message: country.flags.alt
                },
            },
            sun: {
                sunrise: sunData.results.sunrise,
                sunset: sunData.results.sunset,
                day_length: sunData.results.day_length,
            }
        };

        res.json(result);

    } catch (error) {
        res.status(500).json({
            error: "Failed to fetch weather"
        })
    }
})


app.listen(8888, () => {
    console.log("Server started on port 8888");
})