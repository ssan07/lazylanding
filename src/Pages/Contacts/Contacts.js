import React from 'react'

import "./Contacts.css"

function Contacts() {
  return (
    <div className="colourw">

      <div className="co"><img src="../../../public/Assets/image.png" alt='bg' /></div>
      <div className="cont">
        <div className="body"><br /><br /><br /><br /><br /><br /><br />
          <div className="head">Contact Us</div><br /><br /><br /><br /><br /><br /><br /><br />
          <div className="contac">
            Let’s Start Planning Your Next Adventure ✈️<br />
            <br />
            We’d love to hear from you! Whether you’re ready to book your dream vacation, need help customizing an
            itinerary, or just want some travel inspiration, our team is here to help.<br />
            <br />
          </div>
          <hr />
          <div className="head">Get in Touch</div> <br />
          <br />
          <div className="contac">
            <b>📍 Office Address:</b><br />
            Xtravels.Pvt.LTD,<br />
            123 Wander Avenue, Suite 456<br />
            Coimbatore,641001<br />
            <br />
            <b>📞 Phone:</b><br />
            +91 9876543210 <br />
            <br />
            <b>📧 Email:</b><br />
            info@Xtravels.com<br />
            <br />
            <b>🕒 Office Hours:</b><br />
            Monday – Friday: 9:00 AM – 7:00 PM<br />
            Saturday: 10:00 AM – 4:00 PM<br />
            Sunday: Closed<br />
            <br />
          </div>
          <hr />
          <div className="head">Quick Contact Form</div><br />
          <br />
          <div className="contac">
            Fill out the form below and our travel experts will get back to you within 24 hours.<br />





            <form className="form">
              <label>Name: </label><br />&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<input type="text" placeholder="ajay" required /><br />
              <label>Email: </label><br />&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<input type="email" placeholder="ajay@yahoo.com"
                required /><br />
              <label>Phone (optional): </label><br />&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<input type="tel" pattern="[0-9]{10}"
                title="Please enter a 10-digit phone number" placeholder="9876543210" /><br />
              <label>Message / Travel Inquiry: </label><br /><textarea
                placeholder="Enter your inquiries here"></textarea><br /><br />
              <button className="submit">
                <div className="submit">submit</div>
              </button><br />

            </form>


            <br /></div>
          <hr />
          <div className="head">
            Connect With Us</div><br />
          <br />
          <div className="contac">
            Follow us on social media for travel tips, destination highlights, and exclusive deals:<br />
            <br />
            🌍 Facebook: @Xtravels<br />
            <br />
            📸 Instagram: @Xtravels<br />
            <br />
            🐦 Twitter: @Xtravels<br />
            <br />
            🎥 YouTube: @Xtravels<br />
            <br />
          </div>
          <hr />
          <div className="head">
            Emergency Travel Support 🌐</div><br />
          <br />
          <div className="contac">
            If you’re currently traveling with us and need urgent assistance, please call our 24/7 helpline:<br />
            +91 98765 01234<br />
            <br />
            We’re always here to make sure your journey is smooth and stress-free.<br /><br />
          </div>
        </div></div>
    </div>
  )
}

export default Contacts

