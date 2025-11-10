import React, { Suspense, lazy } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Navbar from '../Components/Navbar/Navbar'


const Home = lazy(() => import('../Pages/Home/Home'))
const Login = lazy(() => import('../Pages/Login/Login'))
const Destinations = lazy(() => import('../Pages/Destinations/Destinations'))
const About = lazy(() => import('../Pages/About/About'))
const Booknow = lazy(() => import('../Pages/Booknow/Booknow'))
const Contacts = lazy(() => import('../Pages/Contacts/Contacts'))

function App() {
  const location = useLocation().pathname === '/';

  return (
    <>
      {!location && <Navbar />}
      <Suspense fallback={<div className="text-center pt-10 text-xl font-bold">Loading...</div>}>
        <Routes>
          <Route path='/' element={<Login />} />
          <Route path='/home' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/booknow' element={<Booknow />} />
          <Route path='/destinations' element={<Destinations />} />
          <Route path='/contacts' element={<Contacts />} />
        </Routes>
      </Suspense>
    </>
  )
}

export default App;
