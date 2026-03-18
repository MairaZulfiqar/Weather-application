# 🌤️ AeroWeather Application

A beautiful, modern, and responsive web application that provides real-time weather information for any city around the globe. This project leverages the **Open-Meteo API** to fetch accurate weather data and coordinates, requiring absolutely no registration or API keys.

## ✨ Features
- **Real-Time Forecasting**: Get the current temperature, wind speed, weather conditions, and local time for any specified city.
- **Sleek UI/UX (Glassmorphism)**: Displays weather data inside frosted-glass style cards layered over dynamic, floating CSS background blobs.
- **Fully Responsive**: Carefully engineered minimal interface using plain vanilla CSS, ensuring a great experience on desktops as well as mobile devices.
- **Robust Error Handling**: Indicates a loading state while fetching data and provides visual feedback if a city cannot be found.

## 💻 Tech Stack
- **HTML5**: For semantic layout and structure.
- **CSS3**: Leveraging variables, animations (`@keyframes`), and flexbox/grid for styling.
- **JavaScript (Vanilla JS)**: For asynchronous data fetching (`async/await`) and DOM manipulation.

## 🚀 APIs Used
This app uses 100% free external services provided by [Open-Meteo](https://open-meteo.com/):
1. **[Geocoding API](https://open-meteo.com/en/docs/geocoding-api)** - Used to map user input text (e.g., "Paris") to geographical coordinates (latitude and longitude).
2. **[Weather Forecast API](https://open-meteo.com/en/docs)** - Consumes the coordinates to deliver granular current weather details.

## 🛠️ How to Use
1. Clone the repository to your local machine:
   ```bash
   git clone https://github.com/MairaZulfiqar/Weather-application.git
   ```
2. Navigate to the project directory:
   ```bash
   cd "Weather data 18-03-2026"
   ```
3. Simply double-click `index.html` to open it in your default web browser! No local server, bundler, or API key configuration is required.

## 📸 Demo
Just type the desired location in the center search box, hit the search icon button, and AeroWeather will instantly present the current weather details!
