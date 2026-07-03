import React from 'react'
import Title from './Title'
import { ArrowRight, Mail, UserRound } from 'lucide-react'
import toast from 'react-hot-toast';
import { motion } from "motion/react"

const Contact = () => {
    const onSubmit = async (event) => {
        event.preventDefault()
        const formData = new FormData(event.target)
        formData.append("access_key", "3038db27-d293-4113-8cf7-f966524cc289")
        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData
            });
            const data = await response.json();
            if (data.success) {
                toast.success("Thanku for your submission")
                event.target.reset()
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.message)
        }

    };
    return (
        <motion.div initial='hidden' whileInView='visible' viewport={{once:true}} transition={{staggerChildren: 0.2}} id='contactus' className='flex flex-col items-center gap-6 py-20 px-4 sm:px-12 lg:px-24 xl:px-40 text-center w-full overflow-hidden text-gray-700 dark:text-white'>
            <Title title='Reach out to Us' description='From strategy to executions, we craft digital solutions that move your business forward' />
            <motion.form  initial={{opacity:0, y:30}} whileInView={{opacity:1, y:0}} transition={{duration:0.5, delay: 0.4}} viewport={{once: true}}  onSubmit={onSubmit} className='grid sm:grid-cols-2 gap-3 sm:gap-5 max-w-2xl w-full'>
                <div>
                    <p className='mb-2 text-sm font-medium'>Your Name</p>
                    <div className='flex pl-3 items-center rounded-lg border border-gray-300 dark:border-gray-600'>
                        <UserRound />
                        <input type="text" placeholder='Enter Your Name...' name='name' className='w-full p-3 text-sm outline-none' required />
                    </div>
                </div>
                <div>
                    <p className='mb-2 text-sm font-medium'>Email id</p>
                    <div className='flex pl-3 items-center rounded-lg border border-gray-300 dark:border-gray-600'>
                        <Mail />
                        <input type="email" placeholder='Enter Your Email...' name='email' className='w-full p-3 text-sm outline-none' required />
                    </div>
                </div>
                <div className='sm:col-span-2'>
                    <p className='mb-2 text-sm font-medium'>Message</p>
                    <textarea name="message" id="textarea" rows={8} placeholder='Enter your Message...' className='w-full p-3 text-sm outline-none rounded-lg border border-gray-300 dark:border-gray-600' required></textarea>
                </div>
                <button type='submit' className='px-10 items-center py-3 bg-primary text-white test-sm w-max flex gap-2 rounded-full cursor-pointer hover:scale-103 transition-all'>Submit<ArrowRight size={18} /></button>
            </motion.form>
        </motion.div>
    )
}

export default Contact
