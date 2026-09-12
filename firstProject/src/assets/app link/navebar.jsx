import { Link } from "react-router-dom";
function Navebar(){
    return(
        <>
        <h1>nave bar page</h1>
        <div className="bg-black">
      <nav>
        <ul className="flex bg-blue-600 text-white gap-10 justify-end p-4">
          <li><Link to="/ieee">IEEE Student Beach</Link></li>
          <li><Link to="/career">Career</Link></li>
          <li><Link to="/iquac">IQUAC</Link></li>
          <li><Link to="/nirf">NIRF</Link></li>
          <li><Link to="/exam">Exam</Link></li>
          <li><Link to="/result">Result</Link></li>
          <li><Link to="/degree">Degree Apply</Link></li>
          <li><Link to="/payment">Online Payment</Link></li>
        </ul>
      </nav>
    </div>
        </>
    )
}
export default Navebar;