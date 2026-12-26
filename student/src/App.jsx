
import { Routes, Route } from "react-router-dom";
import Insert from "./assets/insert";
import Show from "./assets/show";

function App() {

    return (
        <>
            <Routes>

                <Route path="/" element={<Show />} />

                <Route path="/insert" element={<Insert />} />

                

            </Routes>
        </>
    );
}

export default App;