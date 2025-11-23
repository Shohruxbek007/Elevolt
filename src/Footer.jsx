import React from 'react'
import { library } from '@fortawesome/fontawesome-svg-core';
import { fas } from '@fortawesome/free-solid-svg-icons';
import { fab } from '@fortawesome/free-brands-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
library.add(fas);
library.add(fab);
const Footer = () => {
  return (
    <div className="text-[yellow] px-2.5 py-2.5 bg-black w-[100%] justify-center flex flex-col">
      <h1>ELEVOLT</h1>
      <p>Power your world</p>
      <div className='w-[100%] grid gap-6.5 grid-cols-2 justify-center justify-items-center  items-center md:grid-cols-4 lg:grid-cols-[repeat(auto-fit,minmax(250px,1fr))] py-1.5'>
        <div>
          <p>About Elevolt</p>
          <p>Shop</p>
          <p>New arrivals</p>
          <p>Flash deals</p>
          <p>Phones</p>
          <p>Chargers</p>
          <p>Case</p>
        </div>
        <div>
          <p>Support</p>
          <p>Contact us</p>
          <p>Shipping info</p>
          <p>Returns & refunds</p>
          <p>Warranty</p>
        </div>
        <div>
          <p>Company</p>
          <p>About elevolt</p>
          <p>Careers</p>
          <p>Privacy policy</p>
          <p>Terms of service</p>

        </div>
        <div>
        <p>Follow us on </p> <p>official accounts</p>
        <div className='flex gap-1.5 py-1.5'>
        <a href=''><FontAwesomeIcon icon={["fab", "instagram"]} beat /></a>
        <a href=''><FontAwesomeIcon icon={["fab", "telegram"]} beat /></a>
        <a href=''><FontAwesomeIcon icon={["fab", "youtube"]} beat /></a>
        <a href=''><FontAwesomeIcon icon={["fab", "tiktok"]} beat /></a>
        </div></div>


      </div></div>
  )
}

export default Footer
