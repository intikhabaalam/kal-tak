import React, { useContext, useEffect, useState } from 'react'
import ThemeContext from '../context/theme/ThemeContext'
import WeatherContext from '../context/weather/weatherContext'
import { fetchWeather } from '../context/weather/weatherService'

const WeatherCard = () => {

    const [city, setCity] = useState("")

    const { dark } = useContext(ThemeContext)
    const { weatherData, dispatch } = useContext(WeatherContext)

    const getWeather = async (city) => {
        const data = await fetchWeather(city)
        dispatch({
            type: "GET_WEATHER",
            payload: data
        })
    }


    const handleFormSubmit = (e) => {
        e.preventDefault()
        getWeather(city)
        setCity("")
    }



    useEffect(() => {
        getWeather("Indore")
    }, [])






    if (!weatherData) {
        return (
            <div className={dark ? "border border-gray-900 p-4 rounded-md" : "border border-gray-200 p-4 rounded-md"}>
                <h3 className="text-gray-500 text-xl mb-4 font-semibold">Weather Loading...</h3>
            </div>
        )
    }


    return (
        <div className={dark ? "border border-gray-900 p-4 rounded-md" : "border border-gray-200 p-4 rounded-md"}>
            <h3 className="text-gray-500 text-xl mb-4 font-semibold">Today's Weather</h3>
            <div className='flex items-center justify-between'>
                <div>
                    <h1 className="text-gray-500 text-4xl my-4 font-semibold">{weatherData?.current.temp_c} C</h1>
                    <h2 className="text-gray-500 text-xl font-semibold">{weatherData?.location.name}</h2>
                </div>
                <div>
                    <img className='h-16 mb-4' src={weatherData?.current.condition.icon} alt="icon" />
                    <p className="text-gray-400 text-sm text-center">{weatherData?.current.condition.text}</p>
                </div>
            </div>
            <form onSubmit={handleFormSubmit} className='my-4'>
                <input value={city} onChange={(e) => setCity(e.target.value)} type="text" className='p-2.5 border border-gray-300 w-full rounded-md' placeholder='Enter City Name' />
                <button className='bg-emerald-500 hover:bg-emerald-600 text-white my-2 w-full py-2.5 font-semibold cursor-pointer rounded-md'>Search Weather</button>
            </form>
        </div>
    )
}

export default WeatherCard
