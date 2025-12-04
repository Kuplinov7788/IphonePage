import React from "react";
import logo from "../assets/Logo (2).png";
import { FaRegHeart } from "react-icons/fa";
import { FiShoppingCart } from "react-icons/fi";
const Navbar = () => {
  return (
    <div>
      <div className="navbar bg-base-100 shadow-sm flex items-center justify-around">
        <div className="flex gap-5 item-center">
          <a className="btn btn-ghost text-xl">
            <img src={logo} alt="Logo" />
          </a>
          <input
            type="text"
            placeholder="Search"
            className="input input-bordered w-24 md:w-auto"
          />
        </div>

        <div className="flex gap-2 items-center">
          <div className="dropdown dropdown-end">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-circle avatar"
            ></div>
          </div>

          <div className="flex items-center gap-20">
            <ul className="flex items-center gap-10 ">
              <li>
                <a href="">Home</a>
              </li>
              <li>
                <a href="">About</a>
              </li>
              <li>
                <a href="">Contact Us</a>
              </li>
              <li>
                <a href="">Blog</a>
              </li>
            </ul>

            <ul className="flex gap-5 items-center">
              <li>
                <FaRegHeart />
              </li>
              <li>
                <FaRegHeart />
              </li>
              <li>
                <FiShoppingCart />
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
