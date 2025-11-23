import React from 'react'
import { Link } from 'react-router-dom'

const Nav = () => {
  return (<div className='flex justify-center'>

    <nav className='fixed px-[30px] backdrop-blur-[7px] rounded-[30px] mt-[5px] w-[98%] h-[60px]   flex justify-between items-center '>
      <h1 className='lg:text-[30px] text-[yellow]'>ELEVOLT</h1>
      <ul className='text-[yellow] lg:text-[25px] hidden lg:flex  flex gap-[20px]'>

        <Link to="/home">Home</Link>
        <Link to="/about">About us</Link>
        <Link to="/store">Store</Link>
        <Link to="contact">Contact</Link>

      </ul><Link to="/nav" className='block lg:hidden text-2xl text-[yellow]'>&#9776;</Link>
    </nav>
    </div>
  )
}

export default Nav
