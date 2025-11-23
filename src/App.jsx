import React from 'react'
import Nav from './Nav'
import Footer from './Footer'
import Content from './Content'
import { BrowserRouter } from 'react-router-dom'
const App = () => {
  return (
    <div className=' w-[100%] min-h-screen'>
        <BrowserRouter>
      <Nav/>
      <Content/>
      <Footer/>
      </BrowserRouter>
    </div>
  )
}

export default App
