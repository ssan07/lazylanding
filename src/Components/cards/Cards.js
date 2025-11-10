// import React from 'react'
// import { useNavigate } from 'react-router-dom'


// function Cards(props) {
//   const navigat=useNavigate();

//   return (
//     <div className='border-none w-[30vh] h-[50vh] bg-blue-150 rounded-lg '>
//       <div className="out">
        
//       <img className='imagetop h-[210px]' loading="lazy" src={props.linkurl} alt='img' />
      
//         <div className='cardbody'>
//           &#128205;{props.locn}<br/>
//             &#128339; {props.days}<br/>
//             &#128176;{props.price}<br/><br/>
            
//             <button className='w-full justify-center bg-white bg-opacity-25' onClick={()=>navigat('/booknow')}>Book Now</button>
//         </div>
//         </div>
//     </div>
//   )
// }

// export default Cards


import React from 'react'
import { useNavigate } from 'react-router-dom'

function Cards(props) {
  const navigate = useNavigate();

  return (
    <div className="border-none w-[30vh] h-[50vh] bg-blue-100 rounded-lg shadow-lg flex flex-col overflow-hidden hover:scale-105 transition transform">
      <div className="flex-1 flex flex-col">
        <img
          className="imagetop h-[150px] w-full object-cover"
          loading="lazy"
          src={props.linkurl}
          alt="img"
        />
        <div className="flex-1 cardbody text-center text-black bg-white bg-opacity-80 p-3 text-lg font-semibold">
          <div className="mb-1">&#128205; {props.locn}</div>
          <div className="mb-1">&#128339; {props.days}</div>
          <div className="mb-2">&#128176; {props.price}</div>
          <button
            className="w-full justify-center bg-blue-600 text-white rounded py-2 shadow hover:bg-blue-700 transition"
            onClick={() => navigate('/booknow')}
          >
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
}

export default Cards;
