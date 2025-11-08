import React, { useState } from 'react'
import Cards from '../../Components/cards/Cards'

// import src1 from "../../../public/places/pic1.jpg"
// import src2 from "../../../public/places/pic2.jpg"
// import src3 from "../../../public/places/pic3.jpg"
// import src4 from "../../../public/places/pic4.jpg"
// import src5 from "../../../public/places/pic5.jpg"
// import src6 from "../../../public/places/pic6.jpg"
// import src7 from "../../../public/places/pic7.jpg"
// import src8 from "../../../public/places/pic8.jpg"
// import src9 from "../../../public/places/pic9.jpg"
import Data from "./Data/Data.json"


// const places = [
//   {k:1,linkurl: src1, locn: "Grand Canyon, Arizona, USA", price: " $899", days: "3 days and 2 nights" },
//   {k:2,linkurl: src2, locn: "Machu Picchu, Peru", price: "$1,299", days: "5 days and 4 nights" },
//   {k:3,linkurl: src3, locn: "Santorini, Greece", price: "$1,499", days: "4 days and 3 nights" },
//   {k:4,linkurl: src4, locn: "Banff National Park, Canada", price: "$1,099", days: "3 days and 2 nights" },
//   {k:5,linkurl: src5, locn: "Torres del Paine National Park, Chile", price: "$1,399", days: "5 days and 4 nights" },
//   {k:6,linkurl: src6, locn: "Fiordland National Park, New Zealand", price: "$1,599", days: "6 days and 5 nights" },
//   {k:7,linkurl: src7, locn: "Iguaçu Falls, Argentina/Brazil", price: "$1,199", days: "3 days and 2 nights" },
//   {k:8,linkurl: src8, locn: "Zhangjiajie National Forest Park, China", price: "$1,099", days: "4 days and 3 nights" },
//   // {k:9,linkurl: src9, locn: "The Dolomites, Italy", price: "$1,299", days: "5 days and 4 nights" }
// ]
const places=Data.cards;

function Destinations() {
  const [search, setSearch] = useState("");
  const x = places.filter(place => place.locn.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className='destinationsbg'></div>
      <div className='search-bar'>
        <input type="text" placeholder="Search destinations" value={search} onChange={e => setSearch(e.target.value)}/>
      </div>
      <div className="cards-container">
        {x.map((place) => (
          <Cards key={place.k} linkurl={place.linkurl} locn={place.locn} price={place.price} days={place.days}/>
        ))}
      </div>
          <table className="table"><tbody>
        <tr>
            <td className="td">
                <div id="contacts">
                    +91 9876543210
                    {/* <a href="mailto:naturetravels@nature.com"><img className="conticon" src="./images/email.png"/></a>
                    <a href="http://instagram.com"><img className="conticon" src="./images/instagram.png"/></a>
                    <a href="http://m.youtube.com"><img className="conticon" src="./images/youtube.png"/></a> */}
                </div>
            </td>
        </tr></tbody>
    </table>
    </div>
  )
}

export default Destinations
