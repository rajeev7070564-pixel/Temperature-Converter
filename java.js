
const temperatureInput = document.getElementById("temperature");
const unitSelect = document.getElementById("unit");
const convertBtn = document.getElementById("convertBtn");
const error = document.getElementById("error");

const celsiusResult = document.getElementById("celsius");
const fahrenheitResult = document.getElementById("fahrenheit");
const kelvinResult = document.getElementById("kelvin");

convertBtn.addEventListener("click", function () {

    const value = temperatureInput.value;
    const unit = unitSelect.value;

    // Clear previous error and results
    error.textContent = "";
    celsiusResult.textContent = "-- °C";
    fahrenheitResult.textContent = "-- °F";
    kelvinResult.textContent = "-- K";

    // Input validation
    if (value.trim() === "" || !Number.isFinite(Number(value))) {
        error.textContent = "Please enter a valid temperature!";
        return;
    }

    const temperature = Number(value);

    // Convert input into Celsius
    let celsius;

    if (unit === "celsius") {
        celsius = temperature;
    }
    else if (unit === "fahrenheit") {
        celsius = (temperature - 32) * 5 / 9;
    }
    else {
        celsius = temperature - 273.15;
    }

    // Absolute zero validation
    if (celsius < -273.15) {
        error.textContent = "Temperature cannot be below absolute zero!";
        return;
    }

    // Convert Celsius into all units
    const fahrenheit = (celsius * 9 / 5) + 32;
    const kelvin = celsius + 273.15;

    // Display results
    celsiusResult.textContent = celsius.toFixed(2) + " °C";
    fahrenheitResult.textContent = fahrenheit.toFixed(2) + " °F";
    kelvinResult.textContent = kelvin.toFixed(2) + " K";

});
