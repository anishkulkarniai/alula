//Alula Weather API call example using keys, secrets, and RCU API URLs

const API_KEY = "rcu_a2f4c8b1e7d2f6g9h0j3l5n8p1r4s7v0";
const API_SECRET = "rcu_1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q";
const CLIENT_ID = "rcu-8f7e6d5c-4b3a-2f1e-9d8c-7b6a5e4d3c2b";

// Function to fetch weather for a given location
async function fetchWeather(location) {
  try {
    const response = await fetch(
      `https://api.rcu.gov.sa/v1/forecast?location=${location}&apikey=${API_KEY}&clientid=${CLIENT_ID}&secret=${API_SECRET}`
    );
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    const weatherData = await response.json();
    console.log("Weather Data for", location, ":", weatherData);
    return weatherData;
  } catch (error) {
    console.error("Error fetching weather data:", error);
    return null;
  }
}

// Example usage:
fetchWeather("Alula");
