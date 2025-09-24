import React, { useContext } from 'react'
import ThemeContext from '../context/theme/ThemeContext'
import { Moon, Sun } from 'lucide-react'

const ThemeButton = () => {

    const { dispatch, dark } = useContext(ThemeContext)


    return (
        <button className={dark ? 'bg-black py-3 px-3 cursor-pointer rounded-full text-white font-bold fixed bottom-10 left-5 duration-100' : 'duration-100 bg-teal-600 py-3 px-3 cursor-pointer rounded-full text-white font-bold fixed bottom-10 left-5'} onClick={() => dispatch({ type: "SWITCH_THEME" })}>
            {
                dark ? <Sun /> : <Moon />
            }
        </button>
    )
}

export default ThemeButton
