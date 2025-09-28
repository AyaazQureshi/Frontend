const userTab = document.querySelector("[data-user]");
const searchTab = document.querySelector("[data-search]");
const userContainer = document.querySelector(".weather-container");
const grantAccessButton = document.querySelector("[data-grantAccess]")
const grantAccessContainer = document.querySelector(".grant-location-container");
const searchform = document.querySelector("[data-searchForm]");
const loadingScreen = document.querySelector(".loading-container");
const userInfoContainer = document.querySelector(".user-info-container");

let currentTab = userTab;
const API_KEY = "a6e5cd1b8b31b8cb93cbcd7151d4e025"; 
currentTab.classList.add("current-tab");
getfromSessionStorage();
// 1 kaam pendig h


// deep h bhai
function switchTab(clickedTab){
    if (clickedTab != currentTab){
        currentTab.classList.remove("current-tab");
        currentTab = clickedTab;
        currentTab.classList.add("current-tab");

        if(!searchform.classList.contains("active")){
            userInfoContainer.classList.remove("active");
            grantAccessContainer.classList.remove("active");
            searchform.classList.add("active");
        }
        else{
            //user visible nhi h toh usko add krdo means switch krdo search yo ur weather
            userInfoContainer.classList.remove("active");
            searchform.classList.remove("active");
            // ur weather display kr rhe h cords store krna padega
            getfromSessionStorage();
        }
    }
}

userTab.addEventListener("click",function (){
    // pass clicked tab
    switchTab(userTab);
});

searchTab.addEventListener("click",function (){
    // pass clicked tab
    switchTab(searchTab);
});

// check cords are store in session storage
function getfromSessionStorage(){
    const localCoordinates = sessionStorage.getItem("user-coordinates");
    if(!localCoordinates){
        grantAccessContainer.classList.add("active");
    }
    else{
        const coordinates = JSON.parse(localCoordinates);
        fetchUserWeatherInfo(coordinates);
    }
}

async function fetchUserWeatherInfo (coordinates){
    const {lat, lon} = coordinates;
    // grant container hatao
    grantAccessContainer.classList.remove("active");
    // make loader screeen visible
    loadingScreen.classList.add("active");

    //api call
    try{
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`);
        const data = await response.json(); 
        loadingScreen.classList.remove("active");
        userInfoContainer.classList.add("active");
        renderWeatherInfo(data);

    }catch(err){
        loadingScreen.classList.remove("active");
        alert("fail to fetch weather data")
    }
}

function renderWeatherInfo(weatherInfo){
    //fetch all details
    const cityname = document.querySelector("[data-cityName]");
    const countryIcon  = document.querySelector("[data-countryIcon]");
    const desc = document.querySelector("[data-weatherDescription]");
    const weatherIcon = document.querySelector("[data-weatherIcon]");
    const temp = document.querySelector("[data-temp]");
    const windspeed = document.querySelector("[data-windspeed]");
    const humidity = document.querySelector("[data-humidity]");
    const cloudiness = document.querySelector("[data-cloudiness]");

    // fetch values and ui pe dikhao
    cityname.innerText = weatherInfo?.name;  //weather info ke andar city ka naam nikalo
    countryIcon.src = `https://flagcdn.com/144x108/${weatherInfo?.sys?.country.toLowerCase()}.png`;  //cdn link copy
    desc.innerText = weatherInfo?.weather?.[0]?.description;
    weatherIcon.src = `https://openweathermap.org/img/w/${weatherInfo?.weather?.[0]?.icon}.png`;
    temp.innerText = weatherInfo?.main?.temp;
    windspeed.innerText = weatherInfo?.wind?.speed;
    humidity.innerText = weatherInfo?.main?.humidity;
    cloudiness.innerText = weatherInfo?.clouds?.all;
}

function getLocation(){
    if (navigator.geolocation){
        navigator.geolocation.getCurrentPosition(showPosition);
    }else{
       //hw--show alert for no geolocation support available
       alert("no geo location support available")
    }
}

function showPosition(position){
    const usercoordinates = {
        lat: position.coords.latitude,
        lon: position.coords.longitude,
    }
    sessionStorage.setItem("user-coordinates", JSON.stringify(usercoordinates));
    fetchUserWeatherInfo(usercoordinates);
}

grantAccessButton.addEventListener("click", getLocation);

const searchInput = document.querySelector("[data-searchInput]");
searchform.addEventListener("submit", (e)=>{
    e.preventDefault();
    let cityName = searchInput.value;
    
    if (cityName === ""){
        return;
    }else{
        fetchSearchWeatherInfo(cityName);
    }
})

async function fetchSearchWeatherInfo (city){
    loadingScreen.classList.add("active");
    userInfoContainer.classList.remove("active");
    grantAccessContainer.classList.remove("active");
    try{
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`);
        const data  = await response.json();
        loadingScreen.classList.remove("active");
        userContainer.classList.add("active");
        renderWeatherInfo(data);
    }catch(err){
        loadingScreen.classList.remove("active");
        console.log(err);
    }
}
