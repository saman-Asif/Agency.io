import React from 'react'
import Title from './Title'
import { motion } from "motion/react"

const OurWork = () => {
    const workData = [
        {
            title: 'Mobile app marketing',
            description: 'We turn bold ideas into powerful digital solutions that connect and engage...',
            image: 'https://img.magnific.com/free-vector/furniture-shopping-app-interface_23-2148660330.jpg?w=360'
        },
         {
            title: 'DashBoard Manangement',
            description: 'We help you execute your plan and deliver results.',
            image: 'https://quixta.com/wp-content/uploads/2026/01/Group-238858.webp'
        },
         {
            title: 'Fitness App Promotion',
            description: 'We turn bold ideas into poweful digital solutions that connect and engage...',
            image: 'https://interexy.com/wp-content/uploads/2022/03/4307057-1024x682.jpg'
        },
    ]
  return (
    <motion.div  initial='hidden' whileInView='visible' viewport={{once:true}} transition={{staggerChildren: 0.2}} id='ourwork' className='flex flex-col items-center gap-6 py-20 px-4 sm:px-12 lg:px-24 xl:px-40 text-center w-full overflow-hidden text-gray-700 dark:text-white/80'>
      <Title title='Our Latest Work' description='From strategy to executions, we craft digital solutions that move your business forward'/>
      <div className='grid sm:grid-cols-2 md:grid-cols-3 gap-6 w-full max-w-5xl'>
       {workData.map((work, idx)=>(
       <motion.div initial={{opacity:0, y:30}} whileInView={{opacity:1, y:0}} transition={{duration:0.5, delay: idx * 0.2}} viewport={{once: true}} key={idx} className='hover:scale-102 duration-500 transition-all cursor-pointer'>
           <img src={work.image} alt="" className='w-full rounded-xl'/>
           <h3 className='mt-3 mb-2 text-start text-lg font-semibold'>{work.title}</h3>
           <p className='text-sm w-5/6 text-start opacity-60'>{work.description}</p>
       </motion.div>
       ))}
      </div>
    </motion.div>
  )
}

export default OurWork
