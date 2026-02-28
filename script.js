async function getWeather() {
    const city = document.getElementById("cityInput").value;

    if (!city) {
        alert("Masukkan nama kota!");
        return;
    }

    try {
        // Gunakan API geocoding dulu untuk ambil koordinat kota
        const geoResponse = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${city}`
        );
        const geoData = await geoResponse.json();

        if (!geoData.results) {
            alert("Kota tidak ditemukan!");
            return;
        }

        const { latitude, longitude, name, country } = geoData.results[0];

        // Ambil data cuaca berdasarkan koordinat
        const weatherResponse = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
        );
        const weatherData = await weatherResponse.json();

        const temp = weatherData.current_weather.temperature;
        const wind = weatherData.current_weather.windspeed;

        document.getElementById("cityName").innerText = name + ", " + country;
        document.getElementById("temperature").innerText = temp + " °C";
        document.getElementById("description").innerText = "Cuaca terkini";
        document.getElementById("humidity").innerText = "-";
        document.getElementById("wind").innerText = wind;

    } catch (error) {
        alert("Terjadi kesalahan!");
        console.log(error);
    }
}