import React from 'react'
import './Cards.css'
import { useNavigate } from 'react-router-dom'


function Cards(props) {
  const navigat=useNavigate();

  return (
    <div className='outline'>
      <div className="out">
        
      <img className='imagetop' src={props.linkurl} alt='img' />
      
        <div className='cardbody'>
          &#128205;{props.locn}<br/>
            &#128339; {props.days}<br/>
            &#128176;{props.price}<br/><br/>
            
            <button onClick={()=>navigat('/booknow')}>Book Now</button>
        </div>
        </div>
    </div>
  )
}

export default Cards
