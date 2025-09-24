export const fetchWeather = async (city) => {
    const response = await fetch(`https://api.weatherapi.com/v1/current.json?key=9ee19f5ead3f474b91b61713250608 &q=${city}&aqi=yes
`)
    const data = await response.json()
    return data
}