import React, { useContext } from 'react'
import ThemeContext from '../context/theme/ThemeContext'

const NewsCard = ({ news }) => {

    const { dark } = useContext(ThemeContext)

    return (
        <div className={dark ? "relative border border-gray-900 p-4 rounded-md flex flex-col md:flex-row space-y-6 md:space-y-0 space-x-6 my-2 " : " my-2 relative border border-gray-200 p-4 rounded-md flex flex-col md:flex-row space-y-6 md:space-y-0 space-x-6"}>
            <img src={news.urlToImage || "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcCBHgbS23kyBw2r8Pquu19UtKZnrZmFUx1g&s"} className='object-cover h-52 w-full md:w-60 rounded-lg' alt="" />
            <div>
                <h1 className='text-xl text-gray-400 font-bold mb-2'>{news.title}</h1>
                <p className='text-sm text-gray-500'>{news.description}</p>
                <p className='text-xs mt-4 text-gray-500'>Source : {news.source.name}</p>
                <p className='text-xs mt-1 text-gray-500'>Date :{new Date(news.publishedAt).toLocaleDateString('en-IN')}</p>
            </div>
            <a href={news.url} target='_blank' className='bg-emerald-500 hover:bg-emerald-600 cursor-pointer py-2 px-4 rounded-md text-white text-sm absolute bottom-5 right-5'>Read Full News</a>
        </div>
    )
}

export default NewsCard
