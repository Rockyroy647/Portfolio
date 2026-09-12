
import { Link, Outlet } from "react-router-dom";

function Layout(){
    return(
  <>
  <nav className="red-300">
    <h1>LOGO</h1>
    <ul>
        <li> <Link to ="Home">HOME</Link></li>
        <li><Link to =" Contact ">Contact</Link></li>
        <li><Link to="Menu">Menu</Link></li>
    </ul>



  </nav>
  
  </>

    )
}