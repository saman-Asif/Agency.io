import React from 'react'
import { motion } from "motion/react"
import logo_dark from "../assets/logo_dark.svg";
import logo from "../assets/logo.svg";

const Footer = ({theme}) => {
  return (
    <motion.div initial={{opacity:0, y:50}} whileInView={{opacity:1, y:0}} viewport={{once: true}} transition={{duration:0.8}} className='bg-slate-50 dark:bg-gray-900 pt-10 sm:pt-10 mt-20 sm:mt-40 px-4 sm:px-10 lg:px-24 xl:px-40'>
      <div className='flex justify-between lg:items-center max-lg:flex-col gap-10'>
        <motion.div initial={{opacity:0, x: -30}} whileInView={{opacity:1, x:0}} viewport={{once: true}} transition={{duration:0.8, delay: 0.2}} className='space-y-5 text-sm text-gray-700 dark:text-gray-400'>
             <img className='w-25 sm:w-40 md:h-10' src={theme === 'dark' ? logo_dark : logo} alt="" />
            <p className='max-w-md'>From strategy to execution we craft digital solutions that move your business forward.</p>
            <ul className='flex gap-8'>
                <li><a className='hover:text-primary' href='#hero'>Home</a></li>
                <li><a className='hover:text-primary' href='#services'>Services</a></li>
                <li><a className='hover:text-primary' href='#ourwork'>Our Work</a></li>
                <li><a className='hover:text-primary' href='#contactus'>Contact Us</a></li>
            </ul>
        </motion.div>
        <motion.div initial={{opacity:0, x: 30}} whileInView={{opacity:1, x:0}} viewport={{once: true}} transition={{duration:0.6, delay: 0.3}} className='text-gray-700 dark:text-gray-400'>
    <h3 className='font-semibold'>Subscribe to our newsletter</h3>
    <p className='text-sm mt-2 mb-6'>The latest news, articles and resources, sent to your inbox weekly.</p>
    <div className='flex gap-2 text-sm'>
        <input type="email" placeholder='Enter your Email...' className='w-full p-3 text-sm rounded 
        outline-none dark:text-gray-200 bg-transparent border border-gray-300 dark:border-gray-500'/>
    <button className='text-white bg-primary px-6 rounded'>Subscribe</button>
    </div>
        </motion.div>
      </div>
      <hr className='border-gray-300 dark:border-gray-600 my-6' />
      <motion.div  initial={{opacity:0}} whileInView={{opacity:1}} viewport={{once: true}} transition={{duration:0.5, delay: 0.4}} className='pb-6 text-sm text-gray-500 flex justify-center sm:justify-between gap-4 flex-wrap'>
        <p>Copyright 2025 &copy; agency.io - All Right Reserved.</p>
        <div>
           <p className='text-sm text-gray-500 '>Powered By Shopify</p>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default Footer
