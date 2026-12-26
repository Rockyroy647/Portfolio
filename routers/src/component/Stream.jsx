
import { Fragment } from "react"
import banner from "./banner2.avif"
import bb2 from "./bb2.avif"
import bb3 from "./bb3.avif"
import bb4 from "./bb4.avif"
import bb5 from "./bb5.avif"
import banner2 from "./banner2.avif"

function Stream(){
    return(
        <>
        <h1>hello baby Stream</h1>

       <section>
        <div className="bg-amber-800">
        <img src={banner}   className="w-full  object-cover rounded-xl hover:scale-105 hover:brightness-75
             transition duration-300"  />
        </div>

           <div className="">
        
             <h1  className="font-extrabold text-white"> premire of the week </h1>

         <div className="flex justify-evenly gap-6  ">
            
         <div className="hover:scale-105 hover:brightness-89 translition duration-300">
        <img src={bb2}  />
        <button className="bg-orange-500 text-white px-10 py-3 rounded-2xl ">book now</button>
        </div>
        <div className="hover:scale-105 hover:brightness-89 translition duration-300"> 
         <img src={bb3}  />
         <button className="bg-orange-500 text-white px-10 py-3 rounded-lg">book now</button>
         </div>
        <div className="hover:scale-105 hover:brightness-89 translition duration-300">
         <img src={bb4}  />
         <button className="bg-orange-500 text-white px-10 py-3 rounded-lg ">book now</button>
        </div>
       <div className="hover:scale-105 hover:brightness-89 translition duration-300">
         <img src={bb5}  />
         <button className="bg-orange-500 text-white px-10 py-3 rounded-lg">book now</button>
        </div>


        




       </div>
         </div>






        




       </section>



        
        </>
    )
}
export default Stream;