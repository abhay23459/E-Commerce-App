import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsletterBox from '../components/NewsletterBox'

const About = () => {
  return (
    <div>
      <div className='text-2xl text-center pt-8 border-t '>
        <Title text1={'ABOUT'} text2={'US'}/>

      </div>

      <div className='my-10 flex flex-col md:flex-row gap-16'>
        <img className='w-full md:max-w-[450px]' src={assets.about_img} alt="" />
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
        <p>We are an online marketplace committed to delivering quality products at fair prices. With a focus on reliability, secure shopping, and customer satisfaction, we aim to make every purchase simple and rewarding.</p>
        <p>At our store, we bring you carefully selected products that combine style, quality, and value. Our goal is to create a seamless shopping experience backed by fast delivery and dependable service.</p>
        <b className='text-gray-800'>Our Mission</b>
        <p>We’re driven by quality, powered by trust, and focused on you. From product selection to delivery, we make online shopping easy and reliable.</p>

        </div>

      </div>
      <div className='text-xl py-4'>
        <Title text1={'WHY'} text2={'CHOOSE US'}/>

      </div>
      <div className='flex flex-col md:flex-row ttext-sm mb-20'>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Quality Assurance:</b>
          <p className='text-gray-600'>Quality is at the core of everything we do. Every product is carefully sourced, thoroughly inspected, and quality-checked to meet high standards before reaching our customers.</p>

        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Convenience:</b>
          <p className='text-gray-600'>We make online shopping convenient and hassle-free. With easy navigation, secure payments, and fast delivery, we ensure a smooth and reliable experience from order to doorstep.</p>

        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Exceptional Customer Service:</b>
          <p className='text-gray-600'>Exceptional customer service defines who we are. Our dedicated support team is always ready to assist, ensuring quick resolutions, clear communication, and a smooth shopping experience every time.</p>

        </div>
        </div>
        <NewsletterBox/>
    
      
    </div>
  )
}

export default About
