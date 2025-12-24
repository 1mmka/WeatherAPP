## Setup Instructions

### 1. Clone the repository
First, clone the project and navigate into the directory:
```bash
git clone <your-repo-url>
cd <your-repo-folder>
```

### 2. Install Dependencies
Install the required Node.js packages:
```bash
npm install express
```

### 3. Set up API key
Open server.js and replace the placeholder with your OpenWeatherMap API key:
```javascript
const WEATHER_API_KEY = "your_api_key_here";
```

### 4. Run the server
Start the application using Node.js:
```bash
node server.js
```

### 5. Open the app - https://localhost:8888

---


## API Usage Details
### Endpoint: `/weather`
* **Method** `GET`
* **Query Parameters** `city` (string)

### Example request:
```http request
GET http://localhost:8888/weather?city=London
```

```json
{
  "weather": {
    "temperature": 12.5,
    "feels_like": 10.3,
    "description": "light rain",
    "coordinates": { "lat": 51.51, "lon": -0.13 },
    "wind_speed": 3.1,
    "country_code": "GB",
    "rain_last_3h": 0.5
  },
  "country": {
    "official_name": "United Kingdom",
    "region": "Europe",
    "maps": { "google": "[https://goo.gl/maps/](https://goo.gl/maps/)..." },
    "flags": { "png": "[https://flagcdn.com/gb.png](https://flagcdn.com/gb.png)", "alt_message": "Flag of United Kingdom" }
  },
  "sun": {
    "sunrise": "07:45:00 AM",
    "sunset": "04:15:00 PM",
    "day_length": "08:30:00"
  }
}
```

---


## Key Design Decisions

1. The backend server.js handles all three API requests: OpenWeatherMap, REST Countries, Sunrise-Sunset API.
    * The frontend index.html + script.js responsible only for input and displaying results.
2. Each API request has error handling with descriptive messages to the frontend.
3. The frontend dynamically generates HTML based on the API response to display weather, country info and sun data.
4. Minimalistic design using CSS

---


## Screenshots

![img.png](images/img.png)
![img.png](images/img2.png)
![img.png](images/img3.png)