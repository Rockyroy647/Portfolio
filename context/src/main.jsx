import { createContext, StrictMode, useContext } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
 
let shyam = createContext
 let person={
  name:"radha",
  age:34.
 }


createRoot(document.getElementById('root')).render(
  <StrictMode>
<shyam.Provider value={person}>
    <App />
 </shyam.Provider>
  </StrictMode>,
)
export {shyam}