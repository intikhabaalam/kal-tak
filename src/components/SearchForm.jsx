import React, { useContext, useState } from 'react'
import ThemeContext from '../context/theme/ThemeContext'
import TrendingList from './TrendingList'
import { Search } from 'lucide-react'
import { fetchNews } from '../context/news/newsService'
import NewsContext from '../context/news/newsContext'

const SearchForm = () => {

    const [topic, setTopic] = useState("")

    const { dark } = useContext(ThemeContext)
    const { dispatch } = useContext(NewsContext)

    const getNews = async (topic) => {

        const data = await fetchNews(topic)
        dispatch({
            type: "GET_NEWS",
            payload: data
        })

    }

    const handleGetNews = (e) => {
        e.preventDefault()
        getNews(topic)
        setTopic("")
    }


    return (
        <div className={dark ? "border border-gray-800 p-4 rounded-sm w-full" : "border border-gray-200 p-4 rounded-sm w-full shadow-md"}>
            <h1 className='text-center my-2 text-gray-600 font-bold text-3xl flex items-center justify-center space-x-2'> <Search className='mx-2' /> Search Any News</h1>
            <p className='text-center mb-2 text-gray-400 text-sm'>Search Any News, Anywhere. 24/7</p>
            <form onSubmit={handleGetNews}>
                <input value={topic} onChange={(e) => setTopic(e.target.value)} type="text" placeholder='Enter Any Topic' className='border mb-2 border-gray-400 bg-white w-full py-2 px-4 rounded-md focus:outline-none' />
                <button className='hover:bg-emerald-700 cursor-pointer bg-emerald-500 my-2 w-full py-2 px-4 rounded-md text-white font-bold'>Search News</button>
            </form>

            <TrendingList />



        </div>
    )
}

export default SearchForm
