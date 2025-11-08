import React from "react";

import img1 from "../../Assets/instagram.png";
import img2 from "../../Assets/youtube.png";
import img3 from "../../Assets/Facebook-Logo-Black-And-White-Transparent-Background-PNG.png";

export default function Home() {
  return (
    <>
      <div className="relative w-screen h-screen overflow-hidden">
        <div className="body">
          <div className="al">
            {/* <video autoPlay muted loop width="100%">
                        <source src="/Assets/246856_small.mp4" type="video/mp4" />
                    </video> */}
            <video
              autoPlay
              muted
              loop
              className="image vid fixed inset-0 w-full h-full object-cover -z-10"
              width="100%"
            >
              <source
                src="/Assets/34608-402679728_small.mp4"
                type="video/mp4"
              />
            </video>
          </div>

          <div id="about">
            <div className="head onimg">
              Where the journey begins, adventure never ends.
            </div>
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />

            <div className="paral">
              <div className="head" id="white">
                About Us
              </div>
              <br />
              <p className="par">
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;At Marté, we
                believe every journey tells a story – and we’re here to make
                yours unforgettable. As a trusted travel partner, we specialize
                in crafting personalized tours, holiday packages, and unique
                experiences that go beyond the ordinary. Whether you’re dreaming
                of a serene beach escape, an adventurous trek through the
                mountains, a cultural city tour, or a family holiday filled with
                laughter, our expert team ensures every detail is thoughtfully
                planned. With years of experience in the tourism industry, we
                take pride in offering: Tailor-made itineraries to suit your
                budget and preferences Comfortable stays and trusted travel
                partners Professional guides who bring destinations to life 24/7
                support to make your trip smooth and stress-free Our mission is
                simple: to turn travel into a hassle-free, joy-filled experience
                that leaves you with lifelong memories. Discover the world with
                us – because with Marté, every trip feels like home away from
                home.
              </p>
            </div>
          </div>
          <footer>
            <div className="fbox">
              <div className="bo">Head Office</div>
              <br />
              <br />
              <hr />
              <br />
              Martee.Pvt.LTD,
              <br />
              123 Wander Avenue, Suite 456
              <br />
              Coimbatore,641001
              <br />
            </div>

            <div className="fbox deat">
              <div className="bo">Branches</div>
              <br />
              <br />
              <hr />
              <br />
              <div className="dest">
                <div>
                  Mumbai
                  <br />
                  Hyderabad
                  <br />
                  Bangalore
                  <br />
                  Chennai
                  <br />
                  Coimbatore
                  <br />
                  Erode
                  <br />
                  Madurai
                  <br />
                </div>
                <div>
                  Trichy
                  <br />
                  Salem
                  <br />
                  Kochi
                  <br />
                  Vellore
                  <br />
                  Pondicherry
                  <br />
                  Nagercoil
                  <br />
                  Kanyakumari
                  <br />
                </div>
              </div>
            </div>
            <div className="fbox">
              <div className="bo">Contacts</div>
              <br />
              <hr />
              <br />
              <div className="leftborder">
                <div className="topic">Call Us</div>
                <div className="info">
                  <a
                    target="_blank"
                    href="tel:+1234567890"
                    className="cal"
                    rel="noopener noreferrer"
                  >
                    9876543210
                  </a>
                </div>
              </div>
              <br />
              <div className="leftborder">
                <div className="topic">Email Us</div>
                <div className="info">
                  <a
                    target="_blank"
                    href="mailto:info@Martee.com"
                    className="cal"
                    rel="noopener noreferrer"
                  >
                    info@Martee.com
                  </a>
                </div>
              </div>
              <br />
              <div className="leftborder">
                <div className="topic">Follow Us</div>
                <div className="info">
                  <a
                    target="_blank"
                    href="http://facebook.com"
                    rel="noopener noreferrer"
                  >
                    <img className="conticon" src={img3} alt="fb" />
                  </a>
                  <a
                    target="_blank"
                    href="http://instagram.com"
                    rel="noopener noreferrer"
                  >
                    <img className="conticon" src={img1} alt="insta" />
                  </a>
                  <a
                    target="_blank"
                    href="http://m.youtube.com"
                    rel="noopener noreferrer"
                  >
                    <img className="conticon" src={img2} alt="yt" />
                  </a>
                </div>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </>
  );
}
