
import { Link, Outlet } from "react-router-dom";
import LOGO from "./bookmyshow.svg";
import { IoSettingsOutline } from "react-icons/io5";
import { FcCustomerSupport } from "react-icons/fc";


function Layout() {
  return (
    <>
     
      <div>
        <nav className="flex justify-evenly items-center p-3">

          <img
            src={LOGO}
            alt="bookmy show"
            className="w-32 h-auto"
          />

          <input
            type="text"
            placeholder="movie event stream play sport and activity"
            className="border-2  rounded-2x1  w-100"
          />

          <select className="border rounded p-2">
            <option value="bhopal">Bhopal</option>
            <option value="indore">Indore</option>
            <option value="delhi">Delhi</option>
          </select>

          
          <Link to="/login">
            <button className="bg-orange-400 rounded-4xl px-5 py-2">
              Sign In
            </button>
          </Link>

          
          <Link to="/satting">
            <IoSettingsOutline className="text-2xl cursor-pointer" />
          </Link>

        </nav>
      </div>


      
      <section className="border-2 bg-amber-50">

        <nav>

          <ul className="flex gap-8 mt-2 p-2">
            <li>
              <Link to="/">Movies</Link>
            </li>

            <li>
              <Link to="/stream">Stream</Link>
            </li>

            <li>
              <Link to="/event">Event</Link>
            </li>

            <li>
              <Link to="/sports">Sports</Link>
            </li>

            <li>
              <Link to="/activities">Activities</Link>
            </li>
          </ul>


          <ul className="justify-end flex gap-8 mr-10 p-2">
            <li>
              <Link to="/list-show">List Your Show</Link>
            </li>

            <li>
              <Link to="/corporates">Corporates</Link>
            </li>

            <li>
              <Link to="/offers">Offers</Link>
            </li>

            <li>
              <Link to="/gift-card">Gift Card</Link>
            </li>
          </ul>

        </nav>

      </section>


      
      <Outlet />


      
      <footer className="mt-10 p-5">
        
        <div className="bg-black text-white">
        <h1 className="text-4xl font-bold">
          Footer Section in layput page =
          list yor show </h1> 
          <p>got a show, event activity or a great exprance? partner with us & git listed on bookMyshow</p>
        <button className="bg-orange-600 justify-end">contact today!</button>
        </div>
<div>

<FcCustomerSupport />


</div>






      </footer>

    </>
  );
}

export default Layout;

