async function getWeather(){

let city = document.getElementById("city").value;

let result = document.getElementById("result");

result.innerHTML = "⏳ Loading...";

let apiKey = "6534241b1d670ed8701b19c5eab918d9";

let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

try{

let response = await fetch(url);
let data = await response.json();

if(data.cod == 200){

result.innerHTML =
`
🌍 ${data.name} <br>
🌡 ${data.main.temp}°C <br>
☁ ${data.weather[0].main}
`;

result.style.animation = "fadeIn 1s ease";

}else{
result.innerHTML = "❌ City not found";
}

}catch(error){
result.innerHTML = "⚠️ Error";
}

}