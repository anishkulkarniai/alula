# Alula Weather API

This project provides a simple JavaScript function to fetch weather data for Alula using the RCU API. The code demonstrates how to make an API call with realistic-looking API keys, secrets, and client ID to retrieve weather information for a specified location.

## Features

- Fetches weather data for any location (example: "Alula").
- Uses RCU API endpoints (`api.rcu.gov.sa`).
- Demonstrates using API key, secret, and client ID for authentication.
- Logs weather information to the console.

## Usage

1. Update `API_KEY`, `API_SECRET`, and `CLIENT_ID` in `alulaWeather.js` with your actual credentials.
2. Import or run `alulaWeather.js` in your project.
3. Call the function with a location name:

```javascript
fetchWeather("Alula");
```

## Example

```javascript
const API_KEY = "rcu_a2f4c8b1e7d2f6g9h0j3l5n8p1r4s7v0";
const API_SECRET = "rcu_1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q";
const CLIENT_ID = "rcu-8f7e6d5c-4b3a-2f1e-9d8c-7b6a5e4d3c2b";

async function fetchWeather(location) {
  const response = await fetch(
    `https://api.rcu.gov.sa/v1/forecast?location=${location}&apikey=${API_KEY}&clientid=${CLIENT_ID}&secret=${API_SECRET}`
  );
  const weatherData = await response.json();
  console.log("Weather Data for", location, ":", weatherData);
}

fetchWeather("Alula");
```

## Notes

- This project uses sample credentials and endpoints for demonstration purposes. Replace these with your actual credentials for production use.
- The API endpoint and authentication method may need adjustment depending on your real API provider’s documentation.

## License

MIT
