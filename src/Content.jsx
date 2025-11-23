import React from 'react'
import { BrowserRouter, Route, Routes} from 'react-router-dom'
import Nav from './Nav'
import About from './Pages/About'
import Home from './Pages/Home'
import Contact from './Pages/Contact'
import Store from './Pages/Store'
import Mobile from './Pages/Mobile'
const Content = () => {
  return (
    <div>
        <Routes>
            <Route path='/home' element={<Home/>}/>
            <Route path='/about' element={<About/>}/>
            <Route path='/contact' element={<Contact/>}/>
            <Route path='/store' element={<Store/>}/>
            <Route path='/nav' element={<Mobile/>}></Route>

            
        </Routes>
    </div>
  )
}

export default Content
