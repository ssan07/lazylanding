import { useState } from "react"
import React from 'react'
import { useNavigate } from 'react-router-dom'

function Login() {
  const navigate = useNavigate();
  const [error,seterror]=useState();
  function handleSubmit(event) {
    event.preventDefault();
    var pwd=document.getElementById("pwd").value;
    
    if(pwd === 'hi'){
      navigate("/home");
    }
    else{
      seterror("wrong password");
    } 
  }
  return (
    <div>
      
      <div className="relative w-screen h-screen overflow-hidden">

        <video autoPlay muted loop className="vid fixed inset-0 w-full h-full object-cover -z-10" >
          <source src="/Assets/Vid.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        <div className="log relative flex justify-center text-[1.5rem] items-center w-full h-full">

          <form className="form1 bg-white bg-opacity-25 p-5 text-center rounded-lg shadow-lg z-10" type="submit" onSubmit={handleSubmit}>
            <div className="loginc text-center pb-2 text-[4rem] text-red-500">Login Now</div>
            <label>Name:<span className="req text-red-500">*</span> </label><br /><input className='rounded-[20px] text-center' type="text" placeholder="ajay"
              required /><br /><br />
            <label>Email:<span className="req text-red-500">*</span> </label><br /><input className='rounded-[20px] text-center' type="email"
              placeholder="ajay@yahoo.com" required /><br /><br />
                          <label>Phone:<span className="req text-red-500">*</span> </label><br /><input className='rounded-[20px] text-center ' type="tel" inputMode="numeric" 
              pattern="[0-9]{10}" title="Please enter a 10-digit phone number" placeholder="9876543210" required/><br /><br />
            <label>Password:<span className="req text-red-500">*</span> </label><br /><input className='rounded-[20px] text-center' id="pwd" type="password"
              title="Enter your password" placeholder="*********" required/><br /><br />
            <div className="submi"><button type='submit' className="submitl bg-white bg-opacity-25 pl-2 pr-2 rounded-[20px]">
              submit
            </button><div className='error'>{error}</div></div><br />

          </form>
        </div>
      </div>
    </div>
  )
}

export default Login
