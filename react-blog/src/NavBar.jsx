import React from "react";
import { Link } from "react-router";

const NavBar = () => {
  return (
    <div className="header">
      <div>
        <Link className="link" to={'/'}>
          <h2>Logo</h2>
        </Link>
      </div>
      <div>
        <ul>
          <li>
            <Link className="link" to={"/home"}>
              Home
            </Link>
          </li>

          <li>
            <Link className="link" to={"/about"}>
              About
            </Link>
          </li>

          <li>
            <Link className="link" to={"/contact"}>
              Contact
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default NavBar;
