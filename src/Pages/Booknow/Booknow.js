import React from 'react'
import './Booknow.css'

function Booknow() {
  return (
    <div>
      <div className='imgclassdi'></div>
    <div className='bookingbg'></div>
      <div className="head">booking</div>
    <form className="form cbox">
        <div className="formdiv">
            <label className="name">Enter your name:</label><br/>
            <input className="name" type="text" placeholder="ajay"/><br/>
            <label className="email">Enter your email:</label><br/>
            <input className="email" type="email" placeholder="ajay@example.com"/><br/>
            <label className="place">Enter the Destination:</label><br/>
            <input className="place" type="email" placeholder="eg:grand canyon"/><br/>
            <label>Enter the day of your visit:</label><br/>
            <input type="date"/><br/>
            <button>submit</button>
        </div>
    </form>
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

export default Booknow
