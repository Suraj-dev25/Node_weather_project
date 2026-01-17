//node api project using fetch method -- readline/promises

import readline from "node:readline/promises";

const API_KEY = "dd943b8f36469967815ba6131b61ba3a"; //website name: open weather---create account and get api key
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const weather = async (city) => {
  const url = `${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("City not found, check city name!");
    }

    const weatherData = await response.json();
    // console.log(weatherData);
    console.log("\nWeather Information");
    console.log(`City: ${weatherData.name}`);
    console.log(`Temprature: ${weatherData.main.temp}`);
    console.log(`Description: ${weatherData.weather[0].description}`);
    console.log(`Humidity: ${weatherData.main.humidity}`);
    console.log(`Wind Speed: ${weatherData.wind.speed}`);
  } catch (error) {
    console.log(error);
  }
};

const city = await rl.question("Enter Your city name:");
await weather(city);
rl.close();
