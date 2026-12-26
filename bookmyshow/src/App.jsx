import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Link } from "react-router-dom";
import Home from "./all file com/Home";
import Navebar from "./all file com/navebar";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        
        <Route index element={<Home />} />
        <Route path="/" element={<Navebar/>}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;