import { use } from "react"
import { useState } from "react"

 function Contact(){

 let [mydata,setdata] = useState(0)
 const [moriya,setmoriya] = useState("blue")

 const [st,setst] =useState(false)




    return(
        <>
        <h1>{mydata}</h1>
        <button onClick={()=> setdata(mydata+1)}>click me</button>
<br /> <hr />
        <button onClick={()=> setmoriya("red")} style={{backgroundColor:moriya, color:"white"}}>change</button>
  

        {st ? <h1>hello false</h1>: <h1>hello beta true</h1>}
        <button onClick={()=>setst(!st)}>shyam😂</button>
        <br />
        <button onClick={()=>setst(st)}> lele</button>


<button onClick={()=>setmoriya(alert("working"))}> cheeeeeeee</button>

        </>
    )

 }
 export default Contact