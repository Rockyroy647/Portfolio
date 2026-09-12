import { useState } from "react";
1
 function Form(){

let[name,setname]= useState("")

function fun(t){
    console.log(t.target.value)
    setname(t.target.value)
}
function shyam(r){
    console.log(r.target.value)

}

    return(
        <>
        
<form >

<label htmlFor="">name</label>
<input type="text"  onChange={fun}/>
 <input type="text"  onChange={shyam}/>



</form>




        
        </>
    )
 }
 export default Form;