import { Routes, Route, } from "react-router-dom";

import Login from "./assets/form/login";
import Insert from "./assets/form/insert";
import About from "./assets/form/about";
import Home from "./assets/form/home";


 function App(){
  return(
    <>
    

<Routes>


  
    <Route index element={<Insert/>}/>
<Route path="/about" element={<About/>} />
<Route path="/home" element={<Home/>}/> 
  <Route path="/Login" element={<Login/>} />
</Routes>
    </>
  )
 }
 export default App;