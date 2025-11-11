import React, { useState } from "react";
import { Link } from "react-router-dom";
import Enterprise from "../Pages/Enterprise";
import Resources from "../Pages/Resources";
import UseCase from "../Pages/UseCase";
import Technology from "../Pages/Technology";
import Contact from "../Pages/Contact";
import Login from "./Login";

const Navbar = () => {
  const [isloginopen, setisloginopen] = useState(false);
  return (
    <div>
      <div>
        <nav className="flex items-center justify-between w-full px-30 py-4">
          <div className="logo-voicing-ai mt-7 ml-40 font-(family-name:--font-inter) font-bold text-[26px] cursor-pointer">
            <Link to="/">
              Voicing <span className="text-voicing-ai-blue">AI</span>
            </Link>
          </div>
          <ul className="flex gap-8 ml-10 mt-9 font-(family-name:--font-inter) font-medium text-lg ">
            <li className="cursor-pointer hover:text-voicing-ai-blue">
              <Link to="/Enterprise">Enterprise</Link>
            </li>
            <li className="cursor-pointer hover:text-voicing-ai-blue">
              <Link to="/Resources">Resources</Link>
            </li>
            <li className="cursor-pointer hover:text-voicing-ai-blue">
              <Link to="/UseCase">UseCase</Link>
            </li>
            <li className="cursor-pointer hover:text-voicing-ai-blue">
              <Link to="/Technology">Technology</Link>
            </li>
            <li className="cursor-pointer hover:text-voicing-ai-blue">
              <Link to="/Contact">Contact Us</Link>
            </li>
          </ul>
          <div className="flex items-center gap-4 ">
            {" "}
            {/**right buttons login and another */}
            <button
              className="font-(family-name:--font-kumbhsans) text-[20px] font-medium cursor-pointer"
              onClick={() => setisloginopen(true)}
            >
              Login
            </button>
            <button className="bg-voicing-ai-blue px-4 py-2.5 font-medium rounded-xl text-base text-white cursor-pointer">
              Book a demo
            </button>
          </div>
        </nav>

        {isloginopen && <Login onClose={() => setisloginopen(false)} />}
      </div>
    </div>
  );
};

export default Navbar;
