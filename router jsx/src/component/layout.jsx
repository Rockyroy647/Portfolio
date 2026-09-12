import { Link , Outlet} from "react-router-dom";
import LOGO from "./bookmyshow.svg";
import { IoSettingsOutline } from "react-icons/io5";

function Layout(){
    return (
        <>
<div>
        <nav className=" flex justify-evenly">
            <img src={LOGO} alt="bookmy show"  className="w-32 h-auto"/>
         <input type="text"  placeholder="movie event streem play sport and activity"      className="center border-2  w-100" />         
        
        
            <select> 
            <option value="bhopal">bhopal </option>
            <option value="indor">indor</option>
            <option value="delhi">delhi</option>
            </select>
            <button className="bg-orange-400 rounded-4xl px-5 py-2">sign in</button>
            <IoSettingsOutline className="font-extrabold text-2xl"/>
 </nav>
    </div> 
    <section className="border-2 bg-amber-50 ">
    <div>
  <nav>
        <ul className="flex gap-8   mt-2   "  >
         <li>
            <Link to="/">movies</Link>
         </li>
         <li>
            <Link to = "/stream">stream </Link>
        </li>
         <li>
            <Link to= "/Contact">event</Link>
         </li>
         <li>
            <Link to= "/Sports">sports</Link>
        </li>
         </ul>
        
    <ul className=" justify-end flex gap-8 mr-10 h-17">
        <li>
        <Link to="/Home">list you show</Link>
        </li>
        <li>
            <Link to="/Home">live event</Link>
        </li>
     <li>
    <Link to="/Home">program</Link>
      </li>


    </ul>
</nav>

</div>
</section>


        <Outlet/>

        <footer>
            <h1 className="text-4xl font-bold">footer section</h1>
        </footer>
        
        </>
    )

}
 export default  Layout;