import React from 'react'
import {motion} from 'framer-motion'

type Props = {
  directionLeft?: boolean ;
}

function Skill6({directionLeft} : Props) {
  return (
    <div className = "group relative flex cursor-pointer">
      <motion.img
        initial = {{
          x: directionLeft ? -200 : 200,
          opacity: 0,
        }}
        transition = {{duration: 1}}
        whileInView = {{opacity: 1, x: 0}}
        src = "https://p7.hiclipart.com/preview/116/40/1024/angle-area-text-brand-other-html-5-thumbnail.jpg"
        className = "rounded-full border border-gray-500 object-cover w-24 h-24 md:w-28 md:h-28   lg:w-24 lg:h-24 xl:w-15 xl:h-15  filter group-hover:grayscale transition duration-300 ease-in-out"
      />
    <div className='absolute opacity-0 group-hover:opacity-80 transition duration-300 ease-in-out group-hover:bg-white w-24 h-24 md:w-28 md:h-28 xl:w-15 xl:h-15 rounded-full z-0'>
      <div className='flex items-center justify-center h-full'>
        <p className='text-lg md:text-2xl xl:text-2xl font-bold text-black opacity-100'>80%</p>
      </div>
    </div>
  </div>
  )
}

export default Skill6


