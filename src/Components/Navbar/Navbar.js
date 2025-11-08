import React from "react";
import logo from "../../Assets/logo.jpg";
import "./Navbar.css";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div>
      <nav>
        <table className="table">
          <tbody>
            <tr>
              <td className="td">
                <img
                  className="logo"
                  src={logo}
                  height="60px"
                  width="60px"
                  alt="img"
                />
              </td>
              <td className="name">Marté</td>
              <td className="td">
                <div className="nav">
                  <ul className="link">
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
                    {/* <li><Link className='linking' to="/login"> Login</Link></li> */}
                  </ul>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </nav>
      <br />
      <br />
    </div>
  );
}

export default Navbar;
