import React from 'react'
import { Route, Routes } from 'react-router-dom'
import { useLocation } from 'react-router-dom'
import Home from '../Pages/Home/Home'
import Login from '../Pages/Login/Login'
import Destinations from '../Pages/Destinations/Destinations'
import Navbar from '../Components/Navbar/Navbar'
import About from '../Pages/About/About'
import Booknow from '../Pages/Booknow/Booknow'
import Contacts from '../Pages/Contacts/Contacts'

function App() {
  const location = useLocation().pathname === '/';
  return (
    <>

      {!location && <Navbar />}
      {/* <Login/> */}
      
        <Routes>
          <Route path='/' element={<Login />} />
          <Route path='/home' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/booknow' element={<Booknow />} />
          <Route path='/destinations' element={<Destinations />} />
          <Route path='/contacts' element={<Contacts />} />
        </Routes>
    </>
  )
}

export default App
