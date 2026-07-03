import { ArrowRight, Menu, Moon, Sun, X } from 'lucide-react'
import React, { useState } from 'react'
import ThemeToggleBtn from './ThemeToggleBtn'
import logo_dark from "../assets/logo_dark.svg";
import logo from "../assets/logo.svg";

import { motion } from "motion/react"
const Navbar = ({theme, setTheme}) => {
    const [isOpen , setIsOpen] = useState("false")
  return (
      <motion.div initial={{opacity:0, y: -50}} animate={{opacity:1, y:0}} transition={{duration:0.6, ease:'easeOut'}} className='py-6 px-4 sm:px-12 lg:px-24 xl:px-40 flex justify-between items-center sticky font-medium top-0 z-20 backdrop-blur-sm w-full bg-white/50 dark:bg-gray-900/70 h-20'>
    <img className='w-25 sm:w-40 md:h-10' src={theme === 'dark' ? logo_dark : logo} alt="" />
    <ul className={`flex items-center gap-6 text-gray-700 dark:text-white ${!isOpen ? 'max-sm:w-0 overflow-hidden' : 'max-sm:w-60 max-sm:pl-10'} max-sm:fixed top-0 bottom-0 right-0 max-sm:min-h-screen max-sm:h-full max-sm:flex-col max-sm:bg-primary max-sm:text-white max-sm:pt-20 sm:items-center transition-all`}>
        <X onClick={()=>setIsOpen(false)} className='w-5 absolute right-4 top-4 sm:hidden'/>
        <a onClick={()=>setIsOpen(false)} href='#' className='sm:hover:border-b'>Home</a>
        <a onClick={()=>setIsOpen(false)} href='#services' className='sm:hover:border-b'>Services</a>
        <a onClick={()=>setIsOpen(false)} href='#ourwork' className='sm:hover:border-b'>Our Work</a>
        <a onClick={()=>setIsOpen(false)} href='#contactus' className='sm:hover:border-b'>Contact Us</a>
    </ul>
    <ul className='flex items-center gap-6'>
        <ThemeToggleBtn theme={theme} setTheme={setTheme}/>
        <Menu onClick={()=>setIsOpen(true)} className='w-4 sm:hidden '/>
       <a href='#contactus' className='text-sm max-sm:hidden bg-primary text-white px-7 py-3 rounded-full cursor-pointer hover:scale-103 transition-all'> <button className=' flex items-center gap-2 justify-center '>Connect <ArrowRight size={18}/> </button></a>
    </ul>
      </motion.div>
  )
}

export default Navbar
