import React from "react";
import "../css_files/Signup.css"
import { SiGnuprivacyguard } from "react-icons/si";
import { MdEmail } from "react-icons/md";
import { RiLockPasswordFill } from "react-icons/ri";
import { FaUser } from "react-icons/fa";
import { FaPhoneAlt } from "react-icons/fa";
const Signup = () => {
  return (
    <div className="min-h-screen bg-gray-900 w-full flex justify-center items-center">
      <div className="flex justify-center items-center w-full h-full">
        <div className="w-full h-3/4 bg-violet-700 text-white flex flex-col items-center justify-center border-2 border-solid border-white md:w-3/4 rounded-3xl lg:w-2/3">
          <div className="headings text-white">
            <div className="flex justify-center items-center mt-2"><h1 className="md:text-3xl mt-4">CashIQ</h1></div>
            <div className="flex justify-center items-center gap-2 mt-4 md:mt-6"><div><SiGnuprivacyguard/></div><h1 className="md:text-2xl ">Signup</h1></div>
          </div>
          <div>
            <div className="flex justify-center items-center mt-4 relative md:mt-8">
                <div className="text-teal-500 absolute z-20 left-2"><FaUser/></div>
                <div>
                    <input type="text" name="name" className="bg-white pl-10 text-gray-500 outline-transparent h-8 rounded-md md:w-90 "/>
                </div>
            </div>
            <div className="flex justify-center items-center mt-4 relative md:mt-8">
                <div className="text-teal-500 absolute z-20 left-2"><MdEmail/></div>
                <div>
                    <input type="email" name="email" className="bg-white pl-10 text-gray-500 outline-transparent h-8 rounded-md md:w-90"/>
                </div>
            </div>
            <div className="flex justify-center items-center mt-4 relative md:mt-8">
                <div className="text-teal-500 absolute z-20 left-2"><FaPhoneAlt/></div>
                <div>
                    <input type="text" name="phone" className="bg-white pl-10 text-gray-500 outline-transparent h-8 rounded-md md:w-90"/>
                </div>
            </div>
            <div className="flex justify-center items-center mt-4 relative mb-6 md:mt-8">
                <div className="text-teal-500 absolute z-20 left-2"><RiLockPasswordFill/></div>
                <div>
                    <input type="password" name="password" className="bg-white pl-10 text-gray-500 outline-transparent h-8 rounded-md md:w-90"/>
                </div>
            </div>
            <div className="mt-4 mb-4 flex justify-center items-center md:mt-8">
                <button type="submit" className="p-1 border-2 border-teal-500 text-teal-500 w-30 rounded-md md:w-40">Submit</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
