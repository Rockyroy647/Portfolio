import { Link } from "react-router-dom";

function Second(){
    return(
        <>
        <h1>second nave bar page</h1>
<div>

<nav>

  <ul className="flex bg-white gap-10 justify-end p-4">

          <li>
            <Link to="/admission">Admission</Link>
          </li>

          <li>
            <Link to="/reserch">Research</Link>
          </li>

          <li>
            <Link to="/life-at-rntu">Life at RNTU</Link>
          </li>

          <li>
            <Link to="/center-research-excellence">
              Center Research Excellence
            </Link>
          </li>

          <li>
            <Link to="/about">About <button></button></Link>
          </li>

          <li>
            <Link to="/contact-us">Contact Us</Link>
          </li>
        </ul>
</nav>


</div>




        </>
    )
}
 export default Second;