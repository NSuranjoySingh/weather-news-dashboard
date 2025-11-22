// WEATHER API
const weatherApi = "https://api.openweathermap.org/data/2.5/weather?q=";
const weatherKey = "389384a03ef2734074400980a2459fd9";  // your key

async function getWeather(city) {
    const res = await fetch(`${weatherApi}${city}&appid=${weatherKey}&units=metric`);
    const data = await res.json();

    if (data.cod === "404") {
        document.getElementById("weatherResult").innerHTML = "<p>City not found</p>";
        return;
    }

    document.getElementById("weatherResult").innerHTML = `
        <h3>${data.name}</h3>
        <p>Temperature: ${data.main.temp}°C</p>
        <p>Humidity: ${data.main.humidity}%</p>
        <p>Weather: ${data.weather[0].main}</p>
    `;
}

document.getElementById("searchBtn").addEventListener("click", () => {
    const city = document.getElementById("cityInput").value;
    if (city !== "") getWeather(city);
});


// NEWS API
const newsApi = "https://newsapi.org/v2/top-headlines?country=in&apiKey=26b24b9c8e00400c87a0cac9319b17c3";

async function getNews() {
    const res = await fetch(newsApi);
    const data = await res.json();

    let html = "";
    data.articles.forEach(article => {
        html += `
            <div class="news-card">
                <h4>${article.title}</h4>
                <p>${article.description || ""}</p>
                <a href="${article.url}" target="_blank">Read more</a>
            </div>
        `;
    });

    document.getElementById("newsContainer").innerHTML = html;
}

document.getElementById("newsBtn").addEventListener("click", getNews);


// DARK MODE TOGGLE
document.getElementById("toggle-btn").addEventListener("click", () => {
    document.body.classList.toggle("dark");
});
