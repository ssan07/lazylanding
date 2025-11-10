import React from "react";
import img1 from "../../Assets/instagram.png";
import img2 from "../../Assets/youtube.png";
import img3 from "../../Assets/Facebook-Logo-Black-And-White-Transparent-Background-PNG.png";

export default function Home() {
  return (
    <div className="relative w-screen min-h-screen bg-white font-sans">
      
      <div className="w-full h-[60vh] overflow-hidden relative flex items-center justify-center bg-black">
        <video
          autoPlay
          muted
          loop
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover z-0"
          width="100%"
        >
          <source src="/Assets/34608-402679728_small.mp4" type="video/mp4" />
        </video>
        <div className="relative z-10 text-white text-5xl font-bold text-center px-8 py-4 rounded-lg">
          Welcome To Marté Travels
        </div>
      </div>

      
      <section className="w-full flex flex-col items-center py-20 px-8 bg-orange-50">
        <h2 className="text-4xl text-blue-800 font-extrabold mb-8">Why Choose Us?</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 w-full max-w-6xl">
          <div className="bg-white rounded-lg p-8 shadow text-center">
            <h3 className="text-lg font-bold text-orange-700 mb-3">Unique Destinations</h3>
            <p>We curate exclusive holiday packages and tours for every style of traveler.</p>
          </div>
          <div className="bg-white rounded-lg p-8 shadow text-center">
            <h3 className="text-lg font-bold text-orange-700 mb-3">Expert Guidance</h3>
            <p>Our travel guides make every trip smooth and memorable.</p>
          </div>
          <div className="bg-white rounded-lg p-8 shadow text-center">
            <h3 className="text-lg font-bold text-orange-700 mb-3">24/7 Service</h3>
            <p>Support, comfort, and reliability wherever you go.</p>
          </div>
        </div>
      </section>

      
      <section className="py-16 bg-white px-4 flex flex-col items-center">
        <h2 className="text-3xl text-green-700 font-bold mb-6">Featured Tours</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl w-full">
          <div className="bg-green-50 p-6 rounded-lg shadow text-center">
            <h4 className="text-xl font-semibold mb-2 text-green-800">Himalayan Adventure</h4>
            <p>Trek the mighty Himalayas with our expert guides and safe trekking packages.</p>
          </div>
          <div className="bg-green-50 p-6 rounded-lg shadow text-center">
            <h4 className="text-xl font-semibold mb-2 text-green-800">Goa Beach Escape</h4>
            <p>Relax and unwind with our exclusive Goa beach holidays, including water sports.</p>
          </div>
          <div className="bg-green-50 p-6 rounded-lg shadow text-center">
            <h4 className="text-xl font-semibold mb-2 text-green-800">Royal Rajasthan</h4>
            <p>Experience the culture, palaces, and colors of Rajasthan with curated city tours.</p>
          </div>
        </div>
      </section>


      <section className="py-16 bg-orange-100 px-4 flex flex-col items-center">
        <h2 className="text-3xl text-red-700 font-bold mb-6">Traveler Stories</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl w-full">
          <div className="bg-white p-6 rounded-xl shadow">
            <blockquote>
              <p className="text-lg italic">“Marté made our honeymoon in Kashmir magical. Every detail was taken care of, and the guides were wonderful!”</p>
            </blockquote>
            <cite className="block mt-3 text-right text-gray-500">– Ankit & Priya</cite>
          </div>
          <div className="bg-white p-6 rounded-xl shadow">
            <blockquote>
              <p className="text-lg italic">“I felt safe traveling solo in Kerala with Marté’s 24/7 support and local expertise. Will book again!”</p>
            </blockquote>
            <cite className="block mt-3 text-right text-gray-500">– Sneha </cite>
          </div>
        </div>
      </section>
      
      <footer className="flex flex-wrap justify-evenly items-start w-full p-5 bg-yellow-700 text-gray-200">
        <div className="fbox">
          <div className="bo text-lg font-semibold mb-2">Head Office</div>
          <hr className="border-gray-400 mb-2" />
          <span>Martee.Pvt.LTD,<br/>123 Wander Avenue, Suite 456<br/>Coimbatore,641001</span>
        </div>
        <div className="fbox">
          <div className="bo text-lg font-semibold mb-2">Branches</div>
          <hr className="border-gray-400 mb-2" />
          <div className="flex gap-10">
            <ul>
              <li>Mumbai</li>
              <li>Hyderabad</li>
              <li>Bangalore</li>
              <li>Chennai</li>
              <li>Coimbatore</li>
              <li>Erode</li>
              <li>Madurai</li>
            </ul>
            <ul>
              <li>Trichy</li>
              <li>Salem</li>
              <li>Kochi</li>
              <li>Vellore</li>
              <li>Pondicherry</li>
              <li>Nagercoil</li>
              <li>Kanyakumari</li>
            </ul>
          </div>
        </div>
        <div className="fbox">
          <div className="bo text-lg font-semibold mb-2">Contacts</div>
          <hr className="border-gray-400 mb-2" />
          <div className="leftborder mb-3 pl-3">
            <div className="topic text-sm">Call Us</div>
            <div className="info"><a target="_blank" href="tel:+1234567890" className="cal">9876543210</a></div>
          </div>
          <div className="leftborder mb-3 pl-3">
            <div className="topic text-sm">Email Us</div>
            <div className="info"><a target="_blank" href="mailto:info@Martee.com" className="cal">info@Martee.com</a></div>
          </div>
          <div className="leftborder pl-3">
            <div className="topic text-sm">Follow Us</div>
            <div className="info flex gap-5 mt-2">
              <a target="_blank" href="http://facebook.com" rel="noopener noreferrer">
                <img className="conticon h-[40px] w-[40px]" src={img3} alt="fb" />
              </a>
              <a target="_blank" href="http://instagram.com" rel="noopener noreferrer">
                <img className="conticon h-[40px] w-[40px]" src={img1} alt="insta" />
              </a>
              <a target="_blank" href="http://m.youtube.com" rel="noopener noreferrer">
                <img className="conticon h-[40px] w-[40px]" src={img2} alt="yt" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
