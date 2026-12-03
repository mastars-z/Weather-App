# Weather App

A responsive weather application that allows users to search for cities, check current weather conditions, and view weather information based on their current location.

## Features

- **City Search:** Search for cities around the world.
- **Location Selection:** Choose from multiple matching locations.
- **Current Location:** Get weather information based on your device's location.
- **Weather Details:** View temperature, feels-like temperature, humidity, precipitation, wind speed, and wind direction.
- **Dynamic Weather UI:** Weather icons and background images change according to the weather conditions and time of day.
- **Local Time:** Display the selected city's local date and time.
- **Default Cities:** Quickly check the weather in selected cities.
- **Responsive Design:** Works on desktop and mobile screens.

## Technologies Used

- HTML5
- CSS3
- JavaScript (Vanilla JS)
- Open-Meteo Geocoding API
- Open-Meteo Forecast API
- BigDataCloud Reverse Geocoding API
- Browser Geolocation API

## APIs Used

- [Open-Meteo Geocoding API](https://open-meteo.com/en/docs/geocoding-api) – Searches for city locations and retrieves their coordinates.
- [Open-Meteo Weather API](https://open-meteo.com/en/docs) – Provides current weather information.
- [BigDataCloud Reverse Geocoding API](https://www.bigdatacloud.com/free-api/free-reverse-geocode-to-city-api) – Converts geographical coordinates into readable location information.

## How to Run Locally

1. Clone this repository:

   ```bash
   git clone https://github.com/mastars-z/Weather-App.git
   ```

2. Open the project folder.

3. Open `index.html` in your browser.

4. Allow location access if you want to use the current location feature.

## What I Learned

While building this project, I practiced:

- Fetching data from external APIs using `fetch()`.
- Working with asynchronous JavaScript using `async/await`.
- Handling API responses and errors.
- Manipulating the DOM dynamically.
- Using event listeners and browser geolocation.
- Working with arrays, objects, and template literals.
- Creating responsive layouts and CSS animations.

## Future Improvements

- Add weather forecasts for upcoming days.
- Add temperature unit conversion (°C / °F).
- Improve loading states and error messages.
- Add more weather conditions and animations.

---

Built as a learning project to practice HTML, CSS, and JavaScript.