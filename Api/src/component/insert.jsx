import { useState } from "react";

function Insert(){

let[frmdata,setdata] = useState({})

function hinput(roy){
    const{name,value} = roy.target
    setdata({...frmdata,[name]:value})
}
 function submit(boy){
    boy.preventDefault()
    console.log(frmdata)
   axios.post('http://localhost:3000/userinfo', setdata)
   .then(()=>alert("inserted success...."))
   .catch((err)=>console.log("not inserted",err))
 }



    return(
        <>
        <h1>this is insert page</h1>

 <form  onSubmit={submit}>

<label htmlFor="">name </label>
<input type="text" name="username"  onChange={hinput}/>  <br /> <br />
<label htmlFor="">age </label> 
<input type="text" name="age"  onChange={hinput}/> <br /> <br />
<label htmlFor="">contact </label> 
<input type="text" name="contact"  onChange={hinput}/> <br /> <br />
<label htmlFor=""> city </label> 
<input type="text" name="city"  onChange={hinput}/> <br /> <br />
<input type="submit" /> 




  </form>





        </>
    )
}
export default Insert;