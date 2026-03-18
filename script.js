document.addEventListener('DOMContentLoaded', () => {
    const searchForm = document.getElementById('search-form');
    const cityInput = document.getElementById('city-input');
    const weatherInfo = document.getElementById('weather-info');
    const loading = document.getElementById('loading');
    const errorMessage = document.getElementById('error-message');

    // Weather code mapping based on WMO descriptions
    const weatherCodes = {
        0: { desc: 'Clear sky', icon: '☀️' },
        1: { desc: 'Mainly clear', icon: '🌤️' },
        2: { desc: 'Partly cloudy', icon: '⛅' },
        3: { desc: 'Overcast', icon: '☁️' },
        45: { desc: 'Fog', icon: '🌫️' },
        48: { desc: 'Depositing rime fog', icon: '🌫️' },
        51: { desc: 'Light drizzle', icon: '🌧️' },
        53: { desc: 'Moderate drizzle', icon: '🌧️' },
        55: { desc: 'Dense drizzle', icon: '🌧️' },
        56: { desc: 'Light freezing drizzle', icon: '🌧️❄️' },
        57: { desc: 'Dense freezing drizzle', icon: '🌧️❄️' },
        61: { desc: 'Slight rain', icon: '🌦️' },
        63: { desc: 'Moderate rain', icon: '🌧️' },
        65: { desc: 'Heavy rain', icon: '🌧️' },
        66: { desc: 'Light freezing rain', icon: '🌧️❄️' },
        67: { desc: 'Heavy freezing rain', icon: '🌧️❄️' },
        71: { desc: 'Slight snow fall', icon: '🌨️' },
        73: { desc: 'Moderate snow fall', icon: '❄️' },
        75: { desc: 'Heavy snow fall', icon: '❄️' },
        77: { desc: 'Snow grains', icon: '❄️' },
        80: { desc: 'Slight rain showers', icon: '🌦️' },
        81: { desc: 'Moderate rain showers', icon: '🌧️' },
        82: { desc: 'Violent rain showers', icon: '⛈️' },
        85: { desc: 'Slight snow showers', icon: '🌨️' },
        86: { desc: 'Heavy snow showers', icon: '❄️' },
        95: { desc: 'Thunderstorm', icon: '🌩️' },
        96: { desc: 'Thunderstorm with slight hail', icon: '⛈️' },
        99: { desc: 'Thunderstorm with heavy hail', icon: '⛈️' }
    };

    // Show initial weather for a default city
    fetchWeatherForCity('London');

    searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const city = cityInput.value.trim();
        if (city) {
            fetchWeatherForCity(city);
        }
    });

    async function fetchWeatherForCity(city) {
        cityInput.blur(); // Hide keyboard on mobile
        showLoading();

        try {
            // First API call: Geocoding to get coordinates
            const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`);
            
            if (!geoRes.ok) throw new Error('Geocoding API failed');
            
            const geoData = await geoRes.json();
            
            if (!geoData.results || geoData.results.length === 0) {
                throw new Error('City not found');
            }

            const location = geoData.results[0];
            const lat = location.latitude;
            const lon = location.longitude;
            const country = location.country || '';
            const cityName = location.name;

            // Second API call: Weather data using coordinates
            const weatherRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&timezone=auto`);
            
            if (!weatherRes.ok) throw new Error('Weather API failed');
            
            const weatherData = await weatherRes.json();
            
            updateUI(cityName, country, weatherData.current_weather);

        } catch (error) {
            console.error(error);
            showError();
        }
    }

    function updateUI(city, country, current) {
        document.getElementById('city-name').textContent = city;
        document.getElementById('country-name').textContent = country;
        
        // Round temperature
        document.getElementById('temperature').textContent = Math.round(current.temperature);
        
        // Wind speed
        document.getElementById('wind-speed').textContent = `${current.windspeed} km/h`;
        
        // Weather Code Interpretation
        const codeInfo = weatherCodes[current.weathercode] || { desc: 'Unknown', icon: '🌍' };
        document.getElementById('weather-condition').textContent = codeInfo.desc;
        document.getElementById('weather-icon').textContent = codeInfo.icon;

        // Parse time properly based on timezone
        try {
            const timeDate = new Date(current.time);
            let hours = timeDate.getHours().toString().padStart(2, '0');
            let minutes = timeDate.getMinutes().toString().padStart(2, '0');
            document.getElementById('local-time').textContent = `${hours}:${minutes}`;
        } catch(e) {
            document.getElementById('local-time').textContent = current.time.split('T')[1] || '--:--';
        }

        hideLoading();
    }

    function showLoading() {
        weatherInfo.classList.add('hidden');
        errorMessage.classList.add('hidden');
        loading.classList.remove('hidden');
    }

    function hideLoading() {
        loading.classList.add('hidden');
        errorMessage.classList.add('hidden');
        weatherInfo.classList.remove('hidden');
    }

    function showError() {
        loading.classList.add('hidden');
        weatherInfo.classList.add('hidden');
        errorMessage.classList.remove('hidden');
    }
});
