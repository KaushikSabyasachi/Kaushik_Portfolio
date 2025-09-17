"use client"
import React from 'react';
import { motion } from 'framer-motion';

const Projects = () => {
  
  return (
    <motion.div className='h-screen relative flex overflow-hidden flex-col text-left md:flex-row max-w-full justify-evenly mx-auto item-center z-0'>
      <h3 className='absolute top-24 uppercase tracking-[20px] text-gray-500 text-2xl'>
        Projects
        </h3>
        
        <div className='relative w-full flex overflow-x-scroll overflow-y-hidden snap-x snap-mandatory z-20 scrollbar scrollbar-thin scrollbar-track-gray-400/20 scrollbar-thumb-[#F7AB0A]/80'>
          {/* Projects */}
        
            <div className='w-screen flex-shrink-0 snap-center flex flex-col space-y-5 item-center justify-center p-20 md:p-20 lg:p-28 h-auto'>
               <motion.img 
               initial = {{
                y:-300,
                opacity:0,    
               }}
                transition = {{duration:1.2}}
                whileInView = {{opacity:1, y:0}}
                viewport={{once:true}}
               src="https://deerdesigner.com/wp-content/uploads/2024/05/Article-34-ecommerce-design-01.png" alt="" 
               
                 className="mx-auto rounded-2xl shadow-lg w-[250px] sm:w-[300px] md:w-[400px] lg:w-[500px] h-auto object-contain"
               />

             <div className='space-y-10 px-0 md:px-10 max-w-6xl'>
              <h4 className='text-4xl font-semibold text-center'>
                <span className='underline decoration-[#F7AB0A]/50'>
                Case study of Project :
                </span>{" "}
                 E-commerce Clone
              </h4> 
              <p className='text-lg text-center md:text-left'>
                Ecommerce website built using React, NextJS, Tailwind CSS and Firebase as the backend. It has authentication using NextAuth and payments using Stripe. Users can add products to the cart and checkout using Stripe payments. The admin can add products to the database using a custom CMS built using Sanity.io.
              </p>
              </div>
          </div>
           <div className='w-screen flex-shrink-0 snap-center flex flex-col space-y-5 item-center justify-center p-20 md:p-20 lg:p-28 h-auto'>
               <motion.img 
               initial = {{
                y:-300,
                opacity:0,    
               }}
                transition = {{duration:1.2}}
                whileInView = {{opacity:1, y:0}}
                viewport={{once:true}}
               src="https://img.freepik.com/free-vector/online-library-electronic-reading-isometric_107791-454.jpg" alt="" 
               className="mx-auto rounded-2xl shadow-lg w-[250px] sm:w-[300px] md:w-[400px] lg:w-[500px] h-auto object-contain"
               />

             <div className='space-y-10 px-0 md:px-10 max-w-6xl'>
              <h4 className='text-4xl font-semibold text-center'>
                <span className='underline decoration-[#F7AB0A]/50'>
                Case study of Project :
                </span>{" "}
                 Digital Library
              </h4> 
              <p className='text-lg text-center md:text-left'>
               I developed a Digital Library and Quiz System using PHP, HTML, CSS, JavaScript, and SQL, offering a user-friendly platform for managing digital resources and quizzes. I implemented an admin portal enabling administrators to upload quiz questions and resources, ensuring streamlined content management and efficient updates, thereby enhancing both user engagement and administrative control.
              </p>
              </div>
          </div>
        </div>
        <div className='w-full absolute top-[30%] bg-[#F7AB0A]/10 left-0 h-[500px] -skew-y-12'/>
    </motion.div>
  )
}

export default Projects;
