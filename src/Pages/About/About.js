import React from 'react';
import img1 from '../../Assets/email.png'
import img2 from '../../Assets/instagram.png'
import img3 from '../../Assets/youtube.png'

function About() {
  return (
    <>
      {/* Fixed background like your old .imgclassdiv */}
      <div
        className="fixed inset-0 -z-10 w-full h-full bg-cover bg-center"
        style={{ backgroundImage: "url('/Assets/camera-1130731.jpg')" }}
      />
      <div className="pt-[80px] px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center text-[60px] font-bold text-red-600 mb-8">About Us</div>
          <div className="text-[24px] text-[antiquewhite] bg-black/60 rounded-xl p-6 mb-6 leading-8">
            <div className="mb-6">
              <div className="font-bold text-lg mb-2">Who We Are</div>
              <span className="block indent-8">
                At Marté, we believe travel is more than just reaching a destination—it’s about creating unforgettable
                stories, forging connections, and experiencing the world in its truest form. We are a global travel
                agency dedicated to curating journeys that inspire, rejuvenate, and transform. From bustling cities and serene
                beaches to remote mountain villages and cultural treasures, our mission is to bring the world closer to you.
              </span>
            </div>
            <div className="mb-6">
              <div className="font-bold text-lg mb-2">Our Vision</div>
              <span className="block indent-8">
                Our vision is simple yet powerful: to make the world accessible to everyone. We want every traveler, whether
                seasoned explorer or first-time adventurer, to discover the richness of cultures, landscapes, and traditions
                across the globe. By crafting personalized itineraries, we turn dream destinations into reality.
              </span>
            </div>
            <div className="mb-6">
              <div className="font-bold text-lg mb-2">Why Choose Us</div>
              <ul className="list-disc list-inside ml-4">
                <li>Global Expertise: Authentic experiences from a worldwide network of partners and local guides.</li>
                <li>Personalized Journeys: Every trip is tailored for your interests and budget.</li>
                <li>Hassle-Free Travel: We handle every detail so you can focus on the adventure.</li>
                <li>24/7 Support: Our team ensures you’re never alone, anywhere in the world.</li>
              </ul>
            </div>
            <div className="mb-6">
              <div className="font-bold text-lg mb-2">What We Offer</div>
              <ul className="list-disc list-inside ml-4">
                <li>International Tours: Iconic landmarks and wonders across continents.</li>
                <li>Luxury Travel: Premium experiences, five-star stays, and world-class service.</li>
                <li>Adventure Escapes: Trekking, safaris, diving, skiing, and more for thrill-seekers.</li>
                <li>Cultural Journeys: Tradition, heritage, and local lifestyles through immersive tours.</li>
                <li>Family & Group Travel: Multi-generational holidays and group adventures made stress-free.</li>
              </ul>
            </div>
            <div className="mb-6">
              <div className="font-bold text-lg mb-2">Our Promise</div>
              <span className="block indent-8">
                At Marté, your journey is our passion. We promise authenticity, comfort, and extraordinary experiences
                beyond ordinary travel. Every itinerary is crafted with care, ensuring you return home not just with souvenirs
                but also with lasting memories.
              </span>
            </div>
            <div className="mb-2">
              <div className="font-bold text-lg mb-2">Join Us on the Journey</div>
              <span className="block indent-8">
                The world is vast, beautiful, and waiting to be explored. Whether you dream of Paris, witnessing the Northern
                Lights in Iceland, or diving the Great Barrier Reef, Marté is here to take you there.<br />
                Let us turn your travel dreams into unforgettable adventures—because with us, the world is truly within reach.
              </span>
            </div>
          </div>
        </div>
        <table className="w-full mt-6">
          <tbody>
            <tr>
              <td className="text-end text-[25px] pr-10">
                <div id="contacts" className="flex items-center justify-end gap-3">
                  +91 9876543210
                  <a href="mailto:naturetravels@nature.com">
                    <img className="w-[35px] h-[35px] inline" src={img1} alt="mail" />
                  </a>
                  <a href="http://instagram.com">
                    <img className="w-[35px] h-[35px] inline" src={img2} alt="insta" />
                  </a>
                  <a href="http://m.youtube.com">
                    <img className="w-[35px] h-[35px] inline" src={img3} alt="yt" />
                  </a>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
}

export default About;
