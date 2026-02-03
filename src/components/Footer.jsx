import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div>
        <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>

            <div>
                <img src={assets.logo} className='mb-5 w-32' alt="" />
                <p className='w-full md:w-2/3 text-gray-600 '>
                    Shop premium products online with secure payments, fast delivery, easy returns, trusted quality, and exciting deals—designed to give you a smooth, reliable, and enjoyable shopping experience every time.Your one-stop online store offering quality products, secure payments, fast delivery, easy returns, great deals, and reliable service—making every shopping experience smooth, convenient, affordable, and trustworthy for customers nationwide daily.
                </p>
            </div>

            <div>
                <p className='text-xl font-medium mb-5'>COMPANY</p>
                <ul className='flex flex-col gap-1 text-gray-600'>
                    <li>Home</li>
                    <li>About us</li>
                    <li>Delivery</li>
                    <li>Privacy Policy</li>

                </ul>
            </div>
            <div>
                <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
                <ul className='flex flex-col gap-1 text-gray-600'>
                    <li>+91-9548-0402-63</li>
                    <li>contact@foreveryou.com</li>

                </ul>
            </div>

        </div>
        <div>
            <hr />
            <p className='py-5 text-sm text-center'>Copyright 2024@ forever.com-All Right Reserved.</p>
        </div>
      
    </div>
  )
}

export default Footer
