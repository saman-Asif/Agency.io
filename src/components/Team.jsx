import React from 'react'
import Title from './Title'
import { motion } from "motion/react"

const Team = () => {
  const teamData = [
  {
    name: "Sarah Jenkins",
    title: "Chief Executive Officer",
    image: "https://media.istockphoto.com/id/2239811671/photo/man-working-remotely-using-laptop-at-home-office.jpg?s=1024x1024&w=is&k=20&c=3jnuhfi-YIuL7Rr3OLhc3qglBosoXxkbMZNi-_86jpA="
  },
  {
    name: "Marcus Chen",
    title: "Chief Technology Officer",
    image: "https://media.istockphoto.com/id/2218333101/photo/confident-mature-man-smiling-in-professional-attire-with-a-calm-background.webp?a=1&b=1&s=612x612&w=0&k=20&c=-Nn26lDOKlTW7rICj5U2l2wjaDWYMLbG1uDnqGV-9kE="
  },
  {
    name: "Elena Rostova",
    title: "VP of Product",
    image: "https://media.istockphoto.com/id/2223787701/photo/happy-businessman-getting-into-his-car.webp?a=1&b=1&s=612x612&w=0&k=20&c=qcIAAAUdQRzfwT7Is-YraxXg9TtXXk2O9ylfnK-v6tM="
  },
  {
    name: "Jamal Washington",
    title: "Lead Developer",
    image: "https://media.istockphoto.com/id/2165425195/photo/portrait-of-a-man-in-an-office.webp?a=1&b=1&s=612x612&w=0&k=20&c=JtdS_7qWuY-M2P2tyfS0RXitmvjPCUk6gk9mzUlXJ00="
  },
  {
    name: "Chloe Martin",
    title: "Senior UX/UI Designer",
    image: "https://media.istockphoto.com/id/2243236749/photo/businessman-walking-in-urban-street-using-phone.webp?a=1&b=1&s=612x612&w=0&k=20&c=mbjch9jT7w2iqTFCUD1C1zMErtHYZmN6SeU_BD0WBu4="
  },
  {
    name: "Diego Silva",
    title: "Marketing Director",
    image: "https://media.istockphoto.com/id/2202837534/photo/mid-adult-sportsman-running-on-treadmill-at-health-club.webp?a=1&b=1&s=612x612&w=0&k=20&c=n-UTMuiATrATeQg452sCX2m59NpUCPkeIxcJIuvEmSk="
  },
  {
    name: "Diego Silva",
    title: "Marketing Director",
    image: "https://media.istockphoto.com/id/2202837534/photo/mid-adult-sportsman-running-on-treadmill-at-health-club.webp?a=1&b=1&s=612x612&w=0&k=20&c=n-UTMuiATrATeQg452sCX2m59NpUCPkeIxcJIuvEmSk="
  },
  {
    name: "Diego Silva",
    title: "Marketing Director",
    image: "https://media.istockphoto.com/id/2202837534/photo/mid-adult-sportsman-running-on-treadmill-at-health-club.webp?a=1&b=1&s=612x612&w=0&k=20&c=n-UTMuiATrATeQg452sCX2m59NpUCPkeIxcJIuvEmSk="
  },
]

  return (
    <motion.div initial='hidden' whileInView='visible' viewport={{once:true}} className='flex flex-col items-center gap-6 py-20 px-4 sm:px-12 lg:px-24 xl:px-40 text-center w-full overflow-hidden text-gray-700 dark:text-white/80'>
      <Title title='Meet the Team' description='A passionate team of digital experts dedicated to your brands success.'/>
      <div className='grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5'>
    {teamData.map((team, idx)=>(
        <motion.div initial={{opacity:0, y:20}} whileInView={{opacity:1, y:0}} transition={{duration:0.4, delay: idx * 0.1}} key={idx} className='flex max-sm:flex-col items-center gap-5 p-4 rounded-xl border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-900 shadow-xl shadow-gray-100 dark: shadow-white/5 hover:scale-103 transition-all duration-400'>
          <img src={team.image} alt="" className='w-12 h-12 rounded-full' />
          <div className='flex-1'>
            <h3 className='font-bold text-sm'>{team.name}</h3>
            <p className='text-xs opacity-60'>{team.title}</p>
          </div>
        </motion.div>
    ))}
      </div>
    </motion.div>
  )
}

export default Team
