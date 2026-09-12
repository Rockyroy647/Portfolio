import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Home(){


let[shai,setsahi] =useState({})
let shym= useNavigate()

function fun(shera){
const{name,value}=shera.target
setsahi({...shai,[name]:value})
}

function submit(ob){
    ob.preventDefault()
    console.log(shai)
    
    
let locatdata= JSON.parse(localStorage.getItem("userdata"))
    if(shai.email != locatdata.email || shai.password != locatdata.password){
        alert("user not define email ")
    }
    
    else{
        alert (".....")
        shym('/about')
    }
    

}



    return(
        <>
        <h1> veryfecation page</h1>
        <form  onSubmit={submit} >
         <label htmlFor="">email</label>
         <input type="text" name="email" onChange={fun} />
         <br /> <br />
<label htmlFor="">password</label>
<input type="text" name="password" onChange={fun}/>

<br /> <br />



<input type="submit" />


</form>

        </>
    )
}
export default Home;