import React, { useContext } from 'react'
import Navbar from './components/Navbar'
import ThemeButton from './components/ThemeButton'
import ThemeContext from './context/theme/ThemeContext'
import SearchForm from './components/SearchForm'
import WeatherCard from './components/WeatherCard'
import { WeatherProvider } from './context/weather/weatherContext'
import NewsContainer from './components/NewsContainer'
import { NewsProvider } from './context/news/newsContext'

const App = () => {

  const { dark } = useContext(ThemeContext)


  return (
    <WeatherProvider>
      <NewsProvider>
        <Navbar />
        <div className={dark ? "min-h-screen p-8 bg-gray-950" : "min-h-screen p-8"}>
          <SearchForm />
          <h1 className='my-4 text-center text-gray-600 font-bold text-2xl'>Latest News</h1>
          <div className={dark ? "border border-gray-900 rounded-sm p-4 grid grid-cols-1 md:grid-cols-3 gap-3" : "border border-gray-200 rounded-sm p-4 grid grid-cols-1 md:grid-cols-3 gap-3"}>
            <WeatherCard />
            <NewsContainer />
          </div>
        </div>
        <ThemeButton />
      </NewsProvider>
    </WeatherProvider>
  )
}

export default App
