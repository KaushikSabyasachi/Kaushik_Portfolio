"use client"
import { motion } from 'framer-motion'
import React from 'react'

const About = () => {
  return (
    <motion.div 
        initial = {{}}
        whileInView={{opacity:1}}
        transition={{duration:1.5}}
    className=' flex flex-col relative h-screen text-center md:text-left md:flex-row max-w-7xl px-10 justify-evenly mx-auto items-center'>
      <h3 className='absolute top-24 uppercase tracking-[20px] text-black-500 text-2xl'>About
      </h3>
      <motion.img
        initial={{
            x:-200,
            opacity:0,
        }}
        transition={{
            duration:1.2,
        }}
        whileInView={{opacity:1, x:0}}
        viewport={{once:true}}
       src ="Kaushik_2.jpg" className='-mb-20 md:mb-0 flex-shrink-0 w-56 h-56 rounded-full object-cover md:rounded-lg md:w-64 md:h-95 xl:w-[500px] xl:h-[600px]' alt=""
      />
      <div className='space-7-10 px-0 md:px-10'>
        <h4 className='text-4xl font-semibold'>Here is a <span className='underline decoration-blue-400'>  little </span> {" "} background</h4>
        <p>
        I am Kaushik Sabyasachi, a dedicated and passionate software engineer with a strong foundation in computer science and a keen interest in developing innovative solutions. I hold a Bachelors degree in Computer Science from Government College Of Engineering Keonjhar , where I graduated with honors. My academic journey has equipped me with a solid understanding of programming languages, data structures, algorithms, and software development methodologies.
        </p>
      </div>
    </motion.div>
  )
}

export default About
