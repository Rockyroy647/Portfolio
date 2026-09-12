import { BrowserRouter, Routes, Route  } from "react-router-dom";
import Main from "./assets/app link/Main";
import Exam from "./assets/app link/exam";
import Result from "./assets/app link/result";
import Degree from "./assets/app link/degree";
import Navebar from "./assets/app link/navebar";
import Second from "./assets/app link/second";
import About from "./assets/app link/about";
import Image from "./assets/app link/image";


import logo from "./assets/logo.png";
function App() {
  return (
    <>
    <BrowserRouter>
<div className="sticky top-0 z-50 bg-white">
   <Navebar/>
   <Second/>
   </div>
      <img src={logo} className="w-60 h-20 mt-2 object-contain" />
<Image/>

    <Routes>
<Route path="/" element={<Main/>}/>
 <Route path = "/exam" element={<Exam/>}/>
 <Route path = "/result" element={<Result/>}/>
 <Route path="/degree" element={<Degree/>}/>
 <Route path="/about" element={<About/>} />

</Routes>
    

    
    
</BrowserRouter>

      
    </>
  )
}

export default App;