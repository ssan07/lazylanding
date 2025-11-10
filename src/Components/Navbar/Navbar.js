import React from "react";
import logo from "../../Assets/logo.jpg";
import humanimg from "../../Assets/image.png";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <>
      <nav className="flex w-full bg-white bg-opacity-20 fixed z-10 justify-between items-center ">
        <img
          className="logo rounded-full h-[50px] w-[50px] "
          src={logo}
          alt="logo"
        />

        <div className="links flex gap-10">
          <ul className="flex items-center gap-8 ">
            <li>
              <Link className="linking" to="/home">
                Home
              </Link>
            </li>
            <li>
              <Link className="linking" to="/about">
                About
              </Link>
            </li>
            <li>
              <Link className="linking" to="/destinations">
                Destination
              </Link>
            </li>
            <li>
              <Link className="linking" to="/contacts">
                Contacts
              </Link>
            </li>
            <li>
              <Link className="linking" to="/booknow">
                Book Now
              </Link>
            </li>
          </ul>
          <div className="links">
            <div className="userlogin ">
              <Link className="linking flex gap-10" to="/">
                Log In
                <img
                  className="human"
                  src={humanimg}
                  alt="human"
                  height="30px"
                  width="30px"
                />
              </Link>
            </div>
          </div>
        </div>
      </nav>
      <br />
      <br />
    </>
  );
}

export default Navbar;
