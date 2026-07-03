import { Container, Eye, MarsStroke, ShieldAlert } from 'lucide-react'
import React from 'react'
import Title from './Title'
import ServiceCard from './ServiceCard'
import { motion } from "motion/react"

const Services = () => {
    const servicesData = [
        {
            title: 'Advertizing',
            description:'We turn bold ideas into powerfuldigital solutions that connect, engage...',
            icon: <ShieldAlert size={30}/>
        },
         {
            title: 'Content Marketing',
            description:'We help you execute your plan and dilever results.',
            icon: <MarsStroke size={30}/>
        },
         {
            title: 'Content Writing',
            description:'We turn bold ideas into powerfuldigital solutions that connect, engage...',
            icon: <Container size={30}/>
        },
         {
            title: 'Social Media',
            description:'We turn bold ideas into powerfuldigital solutions that connect, engage...',
            icon: <Eye size={30}/>
        },
    ]
  return (
    <motion.div initial='hidden' whileInView='visible' viewport={{once:true}} transition={{staggerChildren: 0.2}} id='services' className='flex flex-col items-center gap-6 py-20 px-4 sm:px-12 lg:px-24 xl:px-40 text-center w-full overflow-hidden text-gray-700 dark:text-white/80'>
      <img className='absolute -top-110 -left-70 -z-1 dark:hidden' src="https://img.magnific.com/premium-vector/purple-white-smooth-gradient-abstract-background-backdrop-presentation_1110513-8869.jpg?w=360" alt="" />
      <Title title='How can we help?' description='From strategy to execution we craft digital solutions that move your business forward.'/>
      <div className='flex flex-col md:grid grid-cols-2'>
        {servicesData.map((service, index)=>(
            <ServiceCard key={index} service={service} index={index}/>
        ))}
      </div>
    </motion.div>
  )
}

export default Services
