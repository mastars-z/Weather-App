const heading = document.getElementById("heading")
const currentLocationBtn = document.getElementById("current-location")
const cardContainer = document.getElementById("card-container")
const searchBtn = document.getElementById("search-btn")
const container  = document.getElementById("container")
const cityInput = document.getElementById("city-input")
const searchArea = document.getElementById("search-area")
const weatherBackground = document.getElementById("weather-background")

async function handleSearch(){
    try{
        container.style.display = "flex"
        cardContainer.style.display = "none"
        if(!cityInput.value.trim()){
            container.innerHTML = "<p>Enter a valid location</p>"
            return
        }
        container.innerHTML = "<p>Loading weather...</p>"
        let cityLocations = await searchCity(cityInput.value.trim())
        if(!cityLocations || cityLocations.length === 0){
            container.innerHTML = "<p>City not found or unable to fetch weather</p>"
            return 
        }
        
        showLocations(cityLocations)
} catch(error){
    container.innerHTML = "Something went wrong"
    return 
}
}
function showLocations(locations){
        let html = ""
        locations.forEach((location)=>{
            html += `<div><p><strong>${location.name}</strong></p>
                                    <p>${location.admin1}, ${location.country}</p>
                                    <button class = "location-btn">Select</button>
                                    </div>`
            
        
        })
        container.innerHTML = `<div id="location">${html}</div>`
        document.querySelectorAll(".location-btn").forEach((button,index)=>button.addEventListener("click",async ()=>{
            try{
            let location = locations[index]
            container.innerHTML = "<p>Loading weather ...</p>"
            let weather = await getWeatherByCoordinates(location.latitude, location.longitude)
            if(!weather){
                container.innerHTML = "<p>Unable to fetch weather</p>"
                return null
            }
            showWeather({location,weather,locations}, "search")}
    
        catch(error){
                    container.innerHTML = "Something went wrong"
                    return
                }
            }
            )
        )
            
       
    
    

}

async function searchCity(city){
    try{
        const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=5&language=en&format=json`)
        if(!response.ok){
            return null
        }
        const data = await response.json()
        if(!data || !data.results || data.results.length === 0){
            return null
        }
        let locations = data.results.map((prop) => {
            return {name: prop.name??"",
                    country: prop.country??"",
                    admin1: prop.admin1??"Region unavailable",
                    latitude: prop.latitude,
                    longitude: prop.longitude}
                })
        return locations
        
    } catch(error){
        console.error(error)
        return null
    } 
}

async function getWeatherByCoordinates(latitude, longitude){
    try{
        const response  = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m,wind_direction_10m&timezone=auto`)
        if(response.ok){
            const data = await response.json()
            if(!data || !data.current){
                return null
            }
            return data.current
        }
        else{
            return null
        }
    } catch(error){
        console.error(error)
        return null
    } 
}

function createWeatherCondition(description,dayIcon,nightIcon,image){
    return{
        description,
        dayIcon,
        nightIcon: nightIcon??dayIcon,
        image:{
            day: image[0],
            night: image[1]?? image[0]
        }
    }

}
const weatherConditions = {
    0: createWeatherCondition("Clear sky","☀️","🌙",["clear sky.jpg","clear night.jpg"]),
    1: createWeatherCondition("Mainly clear","🌤️","🌙",["sunny cloudy.jpg","clear night.jpg"]),
    2: createWeatherCondition("Partly cloudy","⛅","☁️",["sunny cloudy.jpg","clear night.jpg"]),
    3: createWeatherCondition("Overcast","☁️",undefined,["overcast.jpg"]),
    45: createWeatherCondition("Fog","🌫️",undefined,["overcast.jpg"]),
    48: createWeatherCondition("Depositing rime fog","🌫️",undefined,["overcast.jpg"]),
    51: createWeatherCondition("Light drizzle","🌦️",undefined,["sunny rain.jpg","rain.jpg"]),
    53: createWeatherCondition("Moderate drizzle","🌦️",undefined,["sunny rain.jpg","rain.jpg"]),
    55: createWeatherCondition("Dense drizzle","🌧️",undefined,["rain.jpg"]),
    61: createWeatherCondition("Slight rain","🌧️",undefined,["rain.jpg"]),
    63: createWeatherCondition("Moderate rain","🌧️",undefined,["rain.jpg"]),
    65: createWeatherCondition("Heavy rain","🌧️",undefined,["rain.jpg"]),
    71: createWeatherCondition("Slight snowfall","❄️",undefined,["snow.jpg"]),
    73: createWeatherCondition("Moderate snowfall","❄️",undefined,["snow.jpg"]),
    75: createWeatherCondition("Heavy snowfall","❄️",undefined,["snow.jpg"]),
    80: createWeatherCondition("Slight rain showers","🌧️",undefined,["rain showers.jpg"]),
    81: createWeatherCondition("Moderate rain showers","🌧️",undefined,["rain showers.jpg"]),
    82: createWeatherCondition("Violent rain showers","🌧️",undefined,["rain showers.jpg"]),
    95: createWeatherCondition("Thunderstorm","⛈️",undefined,["thunderstorm.jpg"]),
    96: createWeatherCondition("Thunderstorm with slight hail","⛈️",undefined,["thunderstorm.jpg"]),
    99: createWeatherCondition("Thunderstorm with heavy hail","⛈️",undefined,["thunderstorm.jpg"])
    
}

function getWeatherCondition(weather_code){
    return weatherConditions[weather_code] || {
        description: "Unknown weather",
        dayIcon:"",
        nightIcon: "",
        image:{
            day: "",
            night: ""
        }
    }
}

function getWindDirection(degrees){
    const directions =["North", "North-East", "East", "South-East", "South", "South-West", "West", "North-West"]
    let direction = Math.round(degrees/45)
    return directions[direction % 8]
}

function formatTime(time){
    let [day,timePart] = time.split("T")
    let [hour, minute] = timePart.split(":")
    hour = Number(hour)
    const period = hour >= 12? "PM": "AM"
    const standardHour = hour % 12 || 12
    return `${day}<br>${standardHour}:${minute} ${period}`
}

function showWeather(weatherData, source="default"){
    weatherBackground.style.opacity = "1"
    const units = {
        temperature_2m: "°C",
        relative_humidity_2m: "%",
        apparent_temperature: "°C",
        precipitation: "mm",
        wind_speed_10m: "km/h"
    }
    let locationResults = weatherData.locations
    let country = weatherData.location.country
    let name = weatherData.location.name
    let region = weatherData.location.admin1
    const condition = getWeatherCondition(weatherData.weather.weather_code)
    const weather = condition.description
    const weatherIcon = weatherData.weather.is_day === 1? condition.dayIcon: condition.nightIcon
    const weatherImageUrl = weatherData.weather.is_day === 1? condition.image.day: condition.image.night
    let temperature = weatherData.weather["temperature_2m"]
    
    weatherBackground.style.background = weatherImageUrl? `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)),url("images/${weatherImageUrl}") center / cover no-repeat` : `linear-gradient(purple 10%, black 50%)`
    let weatherHTML = ` <h1>${name}</h1>
                        <p id="weather-description"><span>${weather}</span><span>${weatherIcon}</span></p>
                        <h2>${temperature} ${units["temperature_2m"]}</h2>
                        <p><strong>Region:</strong> ${region}</p>
                        <p><strong>Country:</strong> ${country}</p>
                        
                        `
    let details = ""
    for (const weather in weatherData.weather){
        let value = weatherData.weather[weather]
        if(weather === "weather_code" || weather === "temperature_2m"){
            continue
        }
        
        
        let regex = /\d+m/
        let label= weather.split("_").join(" ").replace(regex, "").trim()
        label = label[0].toUpperCase() + label.slice(1)
        if(weather === "is_day"){
            label = "Day/Night"
            value = weatherData.weather[weather] === 0? "Night": "Day"
        }
        if(weather === "wind_direction_10m"){
            label = "Wind Direction"
            value = getWindDirection(weatherData.weather[weather])
        }
        if(weather === "apparent_temperature"){
            label = "Feels like"
        }
        if(weather === "time"){
            label = "Local Time"
            value = formatTime(value)
        }
        details += `<div><span>${label} </span> <span><strong>${value} ${units[weather]? units[weather]: ""}</strong></span></div>`
       
    }
    weatherHTML += `<div id="details">${details}</div>`
    weatherHTML += '<button id="back-btn">Back to locations</button>'
    container.innerHTML = weatherHTML 
    heading.style.display = "none"
    currentLocationBtn.style.display = "none"
    cardContainer.style.display = "none"
    searchArea.style.display = "none"

    document.querySelector("#back-btn").addEventListener("click", ()=>{
        if(source === "search"){
            showLocations(locationResults)
        } else{
            container.innerHTML = ""
        }
        
        weatherBackground.style.opacity = 0
        searchArea.style.display = "flex"
        heading.style.display = "block"
        currentLocationBtn.style.display = "block"
        cardContainer.style.display = "flex"
        

    })
    
}

async function loadWeatherCards(){
    const cards = Array.from(document.querySelectorAll(".card"))
    cards.forEach(async (card)=>{
        let city = card.dataset.city
        let locations = await searchCity(city)
        if(locations && locations.length !== 0){
            let location = locations[0]
            let weather = await getWeatherByCoordinates(location.latitude,location.longitude)
            if(!weather){
                card.querySelector(".temp").textContent = "Unavailable"
                return null
            }
            let condition = getWeatherCondition(weather.weather_code)
            card.querySelector(".icon").textContent = weather.is_day === 1? condition.dayIcon: condition.nightIcon
            card.querySelector(".temp").textContent = `${weather.temperature_2m} °C`
            card.querySelector(".location").textContent = location.name
            card.addEventListener("click", ()=>{
                container.style.display = "flex"
                showWeather({location,weather,locations})
            })
        }
        else{
            card.querySelector(".location").textContent = "Unavailable"
            return null
        }
    })
}
async function getUserPosition(position){
    const {latitude, longitude} = position.coords
    let weather = await getWeatherByCoordinates(latitude,longitude)
    if(!weather){
        container.innerHTML = "<p>Unable to fetch weather</p>"
        return null
    }
    let location = await getLocationByCoordinates(latitude, longitude)
    if(!location){
        container.innerHTML = "<p>Unable to identify your location</p>"
        return null
    }
    showWeather({location, weather})
}
function handleError(error){
    container.innerHTML = `<p>Couldn't get your position</p>`
    console.error(error)
}
async function getLocationByCoordinates(latitude, longitude){
    try{
        const response = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`)
        if(!response.ok){
            return null
        }
        const data = await response.json()
        if(!data){
            return null
        }
        return {
            name: data.city || data.locality || "Unknown location",
            admin1: data.principalSubdivision || "Region unavailable",
            country: data.countryName || "Country unavailable",
            latitude,
            longitude}
    } catch(error){
        console.error(error)
        return null
    }
}

searchBtn.addEventListener("click", handleSearch)
cityInput.addEventListener("keydown",(event)=>{
    if(event.key === "Enter"){
        handleSearch()
    }
})
loadWeatherCards()

currentLocationBtn.addEventListener("click", ()=>{
    container.style.display = "flex"
    container.innerHTML = "<p>Getting your location...</p>"
    if(!navigator.geolocation){
        container.innerHTML = "<p>Geolocation is not supported by your browser</p>"
        return 
    }
    navigator.geolocation.getCurrentPosition(getUserPosition, handleError)

})