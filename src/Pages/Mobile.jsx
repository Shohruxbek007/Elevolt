import React from 'react'
import { Link } from 'react-router-dom'
const Mobile = () => {
  return (
    <div>
      <ul className='text-[yellow] h-[100vh] flex flex-col justify-center justify-evenly items-center gap-[10px]'>

        <Link to="/home">Home</Link>
        <Link to="/about">About us</Link>
        <Link to="/store">Store</Link>
        <Link to="contact">Contact</Link>

      </ul>
    </div>
  )
}

export default Mobile
