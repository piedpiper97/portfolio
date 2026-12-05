import { assets } from '@/assets/assets'
import Image from 'next/image'
import React from 'react'

const Contact = () => {
  return (
    <div id="contact" className="w-full px-[12%] py-10 scroll-mt-20 bg-[url('/footer-bg-color.png')]
    bg-no-repeat bg-center bg-size-[90%_auto]">
        <h4 className="text-center mb-2 text-lg font-Ovo">Connect with me</h4>
        <h2 className="text-center text-5xl font-Ovo">Get in touch</h2>

        <p className="text-center max-2xl mx-auto mt-5 mb-12 font-Ovo">Welcome to my projects portfolio. Explore a collection of projects showcasing my expertise in web development, machine learning and AI engineering.</p>
      
    </div>
  )
}

export default Contact
