import React, { useState } from "react";
import Cards from "../../Components/cards/Cards";
import Data from "./Data/Data.json";

const places = Data.cards;

function Destinations() {
  const [search, setSearch] = useState("");
  const x = places.filter((place) =>
    place.locn.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="bg-blue-50 fixed w-full h-full"></div>
      <div className="flex justify-evenly w-screen  m-0 items-start left-0 min-h-screen bg-blue-50">
        <div className="hi destinationsbg px-10">
          <div className="search-bar mb-8 flex justify-center ">
            <input
              type="text"
              placeholder="Search destinations"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border rounded-lg px-4 py-2 shadow focus:ring-2 focus:ring-orange-400 text-lg w-full max-w-md"
            />
          </div>
          <div className="allc flex-col ">
            <div className="cards-container w-full flex flex-wrap gap-5 justify-evenly">
              {x.map((place) => (
                <Cards
                  key={place.k}
                  linkurl={place.linkurl}
                  locn={place.locn}
                  price={place.price}
                  days={place.days}
                />
              ))}
            </div>
          </div>
          {/* <table className="table w-full mt-12">
            <tbody>
              <tr>
                <td className="td text-center py-6">
                  <div
                    id="contacts"
                    className="text-xl font-bold text-orange-700"
                  >
                    +91 9876543210
                  </div>
                  
                  <a href="mailto:naturetravels@nature.com"><img className="conticon" src="./images/email.png"/></a>
                  <a href="http://instagram.com"><img className="conticon" src="./images/instagram.png"/></a>
                  <a href="http://m.youtube.com"><img className="conticon" src="./images/youtube.png"/></a> 
                 
                </td>
              </tr>
            </tbody>
          </table> */}
        </div>
      </div>
    </div>
  );
}

export default Destinations;
