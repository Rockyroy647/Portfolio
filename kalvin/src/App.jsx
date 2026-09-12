import { useState } from "react";
import aditya from "./component/adit.jpg";
import shyam from "./component/shyam.jpg";
import nandu from "./component/nandu.jpeg";
import Contact from "./component/Contact";
import Arrow from "./component/arrow";

function App(){

let [image,setphoto]= useState(aditya)


function fun(){
  setphoto(aditya)
}
function show(){
  setphoto(nandu)
}
function rntu(){
  setphoto(shyam)
}

  return(
    
     <>
    <Contact/>
    <Arrow/>
     <section className="bg-amber-800">
     <div className=" font-extrabold items-center text-center   ">
    <img src= {image} alt="" width={300} style={{ display: "block", margin: "auto" }}  />
    <h1 className="bg-blue-800">Lorem ipsum dolor sit amet consectetur adipisicing elit.</h1>
<br />
<button className="bg-amber-200 hover:bg-blend-difference"   onClick={show}>click me☑️</button>
<hr />
<br />
<button className="font-extrabold border-2   hover:bg-orange-600 bg-amber-400 " onClick={rntu}> fill img</button>
</div>
</section>
<button className="" onClick={fun}>CHANGE</button>
    </>
    
  )
}
export default App;