import React from 'react'

const TrustedBy = () => {
  return (
    <div className='flex flex-col items-center gap-6 py-20 px-4 sm:px-12 lg:px-24 xl:px-40 text-center w-full overflow-hidden text-gray-700 dark:text-white/80'>
      <h3 className='font-semibold'>Trusted By Leading Companies</h3>
      <div className='flex justify-center items-center gap-10 flex-wrap m-4'>
       <img className='w-30 dark:drop-shadow-xl' src="https://static.vecteezy.com/system/resources/thumbnails/019/766/240/small/amazon-logo-amazon-icon-transparent-free-png.png" alt="" />
        <img className='w-30 dark:drop-shadow-xl' src="https://cdn.iconscout.com/icon/free/png-256/free-google-icon-svg-download-png-189807.png?f=webp&w=128" alt="" />
        <img className='w-30 dark:drop-shadow-xl' src="https://upload.wikimedia.org/wikipedia/commons/9/9e/Coinbase.png" alt="" />
        <img className='w-30 dark:drop-shadow-xl' src="https://logos-world.net/wp-content/uploads/2020/09/Microsoft-Logo.png" alt="" />
        <img className='w-30 dark:drop-shadow-xl' src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Rakuten_Global_Brand_Logo.svg/3840px-Rakuten_Global_Brand_Logo.svg.png" alt="" />
        <img className='w-30 dark:drop-shadow-xl' src="https://1000logos.net/wp-content/uploads/2021/06/Zoom-Logo.png" alt="" />
      </div>
    </div>
  )
}

export default TrustedBy
