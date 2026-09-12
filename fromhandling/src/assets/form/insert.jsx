import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { IoIosRadioButtonOn } from "react-icons/io";
import { IoIosContact } from "react-icons/io";
import { IoIosHome } from "react-icons/io";
import { MdOutlineMailLock } from "react-icons/md";
import { RiLockPasswordFill } from "react-icons/ri";





 function Insert(){

 let[mydata,setmydata] = useState({})

let nav =useNavigate()



function fun( roy){
    let{name,value} = roy.target
setmydata({...mydata,[name]:value})
}
function submit(roy){
roy.preventDefault()
console.log(mydata)
localStorage.setItem("userdata",JSON.stringify(mydata))
toast.warning("account create")
 nav("/home")

}


return(
        <>
      <h1>information page </h1> 
      <div className="te">
 <form  onSubmit={submit}>
 <label htmlFor="">name </label>
 <input type="text" name="name" onChange={fun} /><hr />
<label htmlFor="">contact <IoIosContact />
</label>
<input type="text" name="contact" onChange={fun}/><hr />

<label htmlFor="">city <IoIosHome />
</label>
<input type="text" name="city"  onChange={fun} /><hr />
<label htmlFor="">collage</label>
<input type="text" name="collage" onChange={fun}/> <hr />
<label htmlFor="">email <MdOutlineMailLock />
</label>
<input type="text" name="email" onChange={fun} /> <hr />
<label htmlFor="">password <RiLockPasswordFill />
</label>
<input type="text" name="password" onChange={fun} />

<hr />
<input type="submit"/>
<IoIosRadioButtonOn />

 </form>
</div>  

        
        </>
       
    )
 }
 export default Insert;