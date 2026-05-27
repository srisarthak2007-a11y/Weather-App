async function getWeather(){

  let city = document.getElementById("city").value;

  if(city === ""){
    alert("Please enter city name");
    return;
  }

  let url = `https://wttr.in/${city}?format=%t+%C`;

  let response = await fetch(url);

  let data = await response.text();

  document.getElementById("result").innerHTML = data;
}