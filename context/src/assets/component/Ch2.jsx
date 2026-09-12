import { useContext } from "react";
import { shyam } from "../../main";
function Ch2(){

    let {name,age,city,contact} =useContext(shyam)

    return(
        <>
        <h1>hi my name {name} {age} {city} {contact}</h1>
        
        </>
    )
}
export default Ch2;