import React from 'react'

const Home = () => {
  return (
    <div className='w-[100%] h-[100%]'>
      <div className="w-[100%] px-7 flex flex-col justify-center min-h-[80vh] bg-amber-300 bg-cover bg-no-repeat bg-right bg-[url('content.jpeg')] lg:min-h-[100vh]">
        <div className='w-[50%] flex items-end flex-col'>

      <h1 className=' text-[yellow] text-[60px]'>EVERYTHING YOU NEED.</h1>
        <h1 className=' text-[yellow] text-[60px]'> NOTHING YOU DON’T.</h1>
        <p className='  text-[hsl(60,100%,50%)] text-[20px]'>curated, fast, affordable</p>
        <button className='mt-[40px] w-[100px]  bg-[#00FFFF] lg:w-[200px] rounded-[40px]  px-[10px] py-[10px]'>Explore Now</button>
      </div></div>
    </div>
  )
}

export default Home
