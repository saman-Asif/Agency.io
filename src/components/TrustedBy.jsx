import React from 'react'
import { motion } from "motion/react"

const TrustedBy = () => {
  return (
    <motion.div initial={{opacity:0, y:30}} whileInView={{opacity:1, y:0}} transition={{duration:0.6}} viewport={{once: true}} className='flex flex-col items-center gap-6 py-20 px-4 sm:px-12 lg:px-24 xl:px-40 text-center w-full overflow-hidden text-gray-700 dark:text-white/80'>
      <motion.h3 initial={{opacity:0, y:20}} whileInView={{opacity:1, y:0}} transition={{duration:0.5, delay:0.7}} viewport={{once: true}} className='font-semibold'>Trusted By Leading Companies</motion.h3>
      <motion.div initial='hidden' whileInView='visible' transition={{staggerChildren:0.1}} viewport={{once: true}}  className='flex justify-center items-center gap-10 flex-wrap m-4'>
       <motion.img variants={{hidden: {opacity:0, y:10}, visible:{opacity:1, y:0}}} transition={{duration:0.4}} className='w-30 dark:drop-shadow-xl' src="https://static.vecteezy.com/system/resources/thumbnails/019/766/240/small/amazon-logo-amazon-icon-transparent-free-png.png" alt="" />
        <motion.img variants={{hidden: {opacity:0, y:10}, visible:{opacity:1, y:0}}} transition={{duration:0.4}} className='w-30 dark:drop-shadow-xl' src="https://cdn.iconscout.com/icon/free/png-256/free-google-icon-svg-download-png-189807.png?f=webp&w=128" alt="" />
        <motion.img variants={{hidden: {opacity:0, y:10}, visible:{opacity:1, y:0}}} transition={{duration:0.4}} className='w-30 dark:drop-shadow-xl' src="https://upload.wikimedia.org/wikipedia/commons/9/9e/Coinbase.png" alt="" />
        <motion.img variants={{hidden: {opacity:0, y:10}, visible:{opacity:1, y:0}}} transition={{duration:0.4}} className='w-30 dark:drop-shadow-xl' src="https://logos-world.net/wp-content/uploads/2020/09/Microsoft-Logo.png" alt="" />
        <motion.img variants={{hidden: {opacity:0, y:10}, visible:{opacity:1, y:0}}} transition={{duration:0.4}} className='w-30 dark:drop-shadow-xl' src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Rakuten_Global_Brand_Logo.svg/3840px-Rakuten_Global_Brand_Logo.svg.png" alt="" />
        <motion.img variants={{hidden: {opacity:0, y:10}, visible:{opacity:1, y:0}}} transition={{duration:0.4}} className='w-30 dark:drop-shadow-xl' src="https://1000logos.net/wp-content/uploads/2021/06/Zoom-Logo.png" alt="" />
      </motion.div>
    </motion.div>
  )
}

export default TrustedBy
