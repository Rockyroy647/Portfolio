import { Routes, Route } from "react-router-dom";

import Layout from "./component/layout";
import Home from "./component/Home";
import Logo from "./component/Logo";
import Satting from "./component/Satting";
import Stream from   "./component/Stream"

function App() {
  return (
    <Routes>

      <Route path="/" element={<Layout />}>

        {/* Home Page */}
        <Route index element={<Home />} />

        {/* Login Page */}
        <Route path="login" element={<Logo />} />

        {/* Settings Page */}
        <Route path="satting" element={<Satting />} />

        <Route path="Stream" element={<Stream/>}/>

      </Route>

    </Routes>
  );
}

export default App;