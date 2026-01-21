
// function getWeather(city) {
//     let url = `https://goweather.xyz/weather/${city}`;

// fetch("https://goweather.xyz/weather/pune")
//     .then(response => response.json())
//     .then(data => {
//         document.getElementById("weather").innerHTML = `
//             <p><b>Temperature:</b> ${data.temperature}</p>
//             <p><b>Wind:</b> ${data.wind}</p>
//             <p><b>Description:</b> ${data.description}</p>
//             <p><b>Forecast:</b> ${data.forecast[0]}</p>
//             <p><b>Forecast:</b> ${data.forecast[1]}</p>
//             <p><b>Forecast:</b> ${data.forecast[2]}</p>
//         `;
        
//     })

    
  
// }
// getWeather("pune");



// document.getElementById("cityInput").addEventListener("keydown", function(event) {
//     if (event.key === "Enter") {
//         event.preventDefault(); // stops new line in textarea
//         fetchWeather();         // call your API function
//     }
// });


// function fetchWeather() {
//     let city = document.getElementById("cityInput").value.trim();

//     if (city === "") {
//         alert("Please enter a city name");
//         return;
//     }
//     let url = `https://goweather.xyz/weather/${city}`;

//     fetch(url)
//         .then(response => response.json())
//         .then(data => {
//                         if (data.temperature) {
//                 console.log("SUCCESS: Weather data received");
//             } else {
//                 console.log("FAILED: No valid data");
//             }
//             // Convert object to formatted JSON string
//             document.getElementById("weather").textContent =
//                 JSON.stringify(data, null, 2); 
//         })
//         .catch(error => {
//             console.log("Error:", error);
//         });
// }





document.getElementById("cityInput").addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        event.preventDefault(); // stops new line in textarea
        fetchWeather();         
    }
});


function fetchWeather() {
    let city = document.getElementById("cityInput").value.trim();

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    let url = `https://goweather.xyz/weather/${city}`;

    fetch(url)
        .then(response => response.json())
        .then(data => {

            let output = "";

            // Current weather
            output += "<h3>Current Weather</h3>";
            output += "Temperature: " + data.temperature + "<br>";
            output += "Wind: " + data.wind + "<br>";
            output += "Description: " + data.description + "<br><br>";

            // 3-day forecast
            output += "<h3>3 Day Forecast</h3>";

            output += "Day 1: " + data.forecast[0].temperature +
                      ", Wind: " + data.forecast[0].wind + "<br>";

            output += "Day 2: " + data.forecast[1].temperature +
                      ", Wind: " + data.forecast[1].wind + "<br>";

            output += "Day 3: " + data.forecast[2].temperature +
                      ", Wind: " + data.forecast[2].wind + "<br>";

            document.getElementById("weather").innerHTML = output;

            console.log("SUCCESS");
        })
        .catch(error => {
            console.log("ERROR", error);
        });
}

