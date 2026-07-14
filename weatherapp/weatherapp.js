import axios from "axios";
import readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("Enter city name :", async (city) => {
  //const apiKey = "83a9597e0f26d46a434fc7022561b6ee";
  const url =
    "https://api.open-meteo.com/v1/forecast?latitude=26.85&longitude=80.95&current_weather=true";

  try {
    const response = await fetch(url);
    const data = await response.json();

    console.log("Weather Data:", data);
    console.log("Temperature:", data.current_weather.temperature);
  } catch (error) {
    console.error("Error fetching data:", error);
  } finally {
    rl.close();
  }
});
