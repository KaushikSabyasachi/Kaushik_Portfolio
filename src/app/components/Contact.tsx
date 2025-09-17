"use client"
import React from 'react'
import{ PhoneIcon, MapPinIcon, EnvelopeIcon} from "@heroicons/react/24/solid";
import { useForm,SubmitHandler } from 'react-hook-form';

type Inputs ={
  name: string,
  email: string,
  subject: string,
  message: string,
}

function Contact() {
const { register, handleSubmit, } = useForm<Inputs>();

  const onSubmit: SubmitHandler<Inputs> = (formdata) => {
    window.location.href = `mailto:kaushiksabyasachi6975@gmail.com?subject=${formdata.subject}&body=Hi, my name is ${formdata.name}. ${formdata.message} (${formdata.email})`
  };

  return (
    <div className='h-screen flex relative flex-col text-center md:text-left md:flex-row max-w-7xl px-10 justify-evenly mx-auto items-center'>
      <h3 className='absolute top-24 uppercase tracking-[20px] text-gray-500 text-2xl'> Contact 
      </h3>
  
     <div className='flex flex-col space-y-1'> 
      <h4 className='text-2xl font-semibold text-center'>
        I have got just what you need.{" "}
        <span className='underline decoration-blue-400/50'>Lets Talk.</span>
      </h4> 

        <div className="space-y-2">
          <div className='flex items-center space-x-5 justify-center'>
            <PhoneIcon className='text-[#F7AB0A] h-7 w-7 animate-pulse'/>
            <p className="text-2xl">+91 8328932057 </p>
          </div>

          <div className='flex items-center space-x-5 justify-center'>
            <EnvelopeIcon className='text-[#F7AB0A] h-7 w-7 animate-pulse'/>
            <p className="text-2xl">kaushiksabyasachi6975@gmail.com </p>
          </div>
          <div className='flex items-center space-x-5 justify-center'>
            <MapPinIcon className='text-[#F7AB0A] h-7 w-7 animate-pulse'/>
            <p className="text-2xl">Bhubaneswar ,Odisha ,India</p>
          </div>
        </div>
      
        <form  onSubmit ={handleSubmit(onSubmit)} className='flex flex-col space-y-2 w-fit mx-auto'>
          <div className="flex space-x-2">
            <input {...register('name')} className='contactInput' type="text" placeholder='Name' />
            <input {...register('email')} className='contactInput' type="email" placeholder='Email' />
          </div>
          <input {...register('subject')} className='contactInput' type="text" placeholder='Subject' />
          
          
          <textarea {...register('message')} className='contactInput' placeholder='Message' />
          <button type="submit" className='bg-[#F7AB0A] py-5 px-10 rounded-md text-black font-bold text-lg '>Submit</button>
        </form>
        
      </div>
  </div>
  )

}

export default Contact;
