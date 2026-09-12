import { useState } from "react"
import bb2 from "./bb2.avif"
import bb1 from "./bb1.avif"
import shyam from "./shyam.jpg"

function Arrow(){
    let [mydata,setdata] = useState(null)
    

return(
    <>
    <div>
    <div>
        
<img  className="" src={bb2}

onClick={()=> setdata (mydata === 1 ? null : 1 )}
        style={{
          width: mydata === 1 ? "400px" : "150px",
          cursor: "pointer",
        }}  
 />
 <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid facilis tenetur, repellat veritatis fuga dolorem atque totam numquam consequuntur in quaerat ad, minima placeat commodi distinctio omnis, asperiores cupiditate hic.</p>
 </div>
<hr />
<img src={bb1}
onClick={()=> setdata(mydata === 2 ? null : 2)}
style={{width: mydata === 2 ? "400px" : "150px",
    cursor:"pointer",
}}
/>

<img src={shyam}
onClick={()=> setdata(mydata === 3 ? null : 3)}
style={{width: mydata === 3 ? "800px" : "150",
    cursor:"pointer"
 }}
/>




   </div> 
    </>
)




}
export default Arrow; 