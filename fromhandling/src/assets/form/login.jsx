import { useState } from "react";
import { toast } from "react-toastify";

function Login(){

let [frm,setfrm]=useState({})

function fun(e){
    const{name,value} = e.target
    setfrm({...frm,[name]:value})

}

function submit(r){
    r.preventDefault()
    console.log(frm)
    let locatdata= JSON.parse(localStorage.getItem("userdata"))
    toast.success("good well form")
    if(frm.email != locatdata.email || frm.password != locatdata.password){
        alert("user not define email ")
    }
    
    else{
        alert ("user founde.....")
    }
    


}



    return(
        <>
        <h1>login page</h1>
        <form onSubmit={submit} >
        <label htmlFor="">email</label>
        <input type="text" name="email" onChange={fun}/>
        <hr />
        <label htmlFor="">password</label>
        <input type="text"  name="password" onChange={fun}/>


        <input type="submit" />
        </form>
        </>
    )
}
export default Login;