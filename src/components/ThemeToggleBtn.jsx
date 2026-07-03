import React, { useEffect } from 'react'
import { Moon, Sun, } from 'lucide-react'
const ThemeToggleBtn = ({ theme, setTheme }) => {
    useEffect(()=>{
    const prefersDarkMode = window.matchMedia('(prefers-color-scheme: dark').matches
    setTheme(theme || (prefersDarkMode) ? 'dark' : 'light')
    },[])
    useEffect(()=>{
    if(theme === 'dark'){
        document.documentElement.classList.add('dark')
    }else{
        document.documentElement.classList.remove('dark')
    }
    localStorage.setItem('theme', theme)
    },[theme])
    return (
        <>
            <button className='border border-gray-700 p-1.5 rounded-xl'>{theme === 'dark' ? (
            <Moon className='text-white'
             onClick={() => setTheme('light')}
            />) : (
            <Sun 
            onClick={() => setTheme('dark')}
            />)}</button>
        </>
    )
}

export default ThemeToggleBtn
