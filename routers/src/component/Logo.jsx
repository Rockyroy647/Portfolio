import { FaGoogle, FaApple } from "react-icons/fa";
import { SiGmail } from "react-icons/si";
import { FaSquarePhone } from "react-icons/fa6";

function Logo() {
  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center ">

      <div className="bg-amber-700 shadow-xl rounded-xl p-8 ">

        <h1 className="text-3xl font-bold text-center mb-8">
          Get Started
        </h1>
        
        <button className="border-2 w-full p-3 rounded-lg mb-5 flex items-center gap-4">
          <FaGoogle />
          Continue with Google <input type="text" name="" id="" />
        </button>
      

        <button className="border-2 w-full p-3 rounded-lg mb-5 flex items-center gap-4">
          <SiGmail />
          Continue with Email
        </button>

        <button className="border-2 w-full p-3 rounded-lg mb-5 flex items-center gap-4">
          <FaApple />
          Continue with Apple
        </button>

        <div className="flex gap-2 items-center">

          <FaSquarePhone className="text-2xl" />

          <select className="border-2 p-3 rounded-lg">
            <option>+91</option>
            <option>+971</option>
            <option>+7</option>
          </select>

          <input
            type="tel"
            placeholder="Mobile number"
            className="border-2 p-3 rounded-lg w-full"
          />

        </div>

      </div>

    </div>
  );
}

export default Logo;