export const getWeather = async (city) =>{
    //Consumir la API
    const apiKey ='030075b186a7f6d743c0d332121323c4'
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=es`
    const response = await fetch(url);
    const data = response.json();
    console.log(data);
    return data;
}