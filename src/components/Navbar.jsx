import React, { useContext } from 'react'
import ThemeContext from '../context/theme/ThemeContext'
import { Newspaper } from 'lucide-react'

const Navbar = () => {

    const { dark } = useContext(ThemeContext)


    return (
        <nav className={dark ? 'bg-black py-2 px-8 flex space-x-2 ' : ' flex space-x-2 bg-teal-600 py-2 px-8'}>
            <Newspaper className='text-white' /> <h1 className='text-xl font-bold text-white'>  Kal-Tak</h1>
        </nav>
    )
}

export default Navbar
