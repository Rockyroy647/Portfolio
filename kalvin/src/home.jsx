import bb2 from "./component/bb2.avif"
import bb3 from "./component/bb3.avif";
import bb5 from "./assets/bb5.avif";
function Home(){

 return(
 <>
 <section className=" flex  items-center justify-evenly text-center gap-10 ">
<div className=" text-left p-5 w-1/2  ">
<h1 className=" bg-red-800 font-bold ">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eveniet, alias.</h1>
<p> lorem ipsum dolor sit amet consectetur adipisicing elit. Odio, dolore eos nobis architecto,
    est, deleniti corporis pariatur similique quidem blanditiis exercitationem sapiente officia. Assumenda iure, repudiandae temporibus hic molestiae suscipit.</p>
    <h1 className="text-right   ">🙈</h1>
<button  className="border-2 rounded-3xl items-center px-5 py-2 mt-5  " >submit</button>
</div>
<div>
<img src={bb2} alt="card" className="w-1/2 flex justify-center " />
 </div>
 </section>
        <section className=" flex gap-30 flex-wrap rounded-2xl text-center p-5  justify-evenly ">
            <div className="border-2 rounded-3xl items-center p-5  w-80  hover:scale-150 transition duration-150 ">
      <img src={bb3} alt=""  className="w-full  "/>          
   <h1 className="bg-amber-300 font-bold  mt-5 ">Lorem ipsum dolor sit amet consectetur adipisicing elit.</h1>
   <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Obcaecati quaerat
 velit laudantium exercitationem adipisci blanditiis fuga atque, nostrum quam distinctio repellendus officiis 
 unde? Non dolorem dolores exercitationem laudantium neque unde.</p>
    <button className="border-2  rounded-3xl bg-amber-950  text-amber-50 px-5 py-2 mt-5"> 
view more 🫵</button>
</div>

 <div className="border-2 rounded-3xl   text-center p-5 w-80  hover:scale-150 transition duration-150">
    <img src={bb2} alt="" />
    <h1 className="mt-5  font-bold bg-amber-300 " >Lorem ipsum dolor sit amet consectetur adipisicing elit.</h1>
    <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Asperiores, voluptates. Culpa et nulla accusamus, architecto natus corporis 
    facilis porro sunt esse dignissimos minima accusantium asperiores nemo libero rerum, exercitationem obcaecati!</p>

      <button className="border-2 rounded-3xl bg-amber-950 text-amber-50 px-5 py-2 mt-5 hover:bg-red-500">book now ☑️</button>
 </div>
 <div className=" border-2  rounded-3xl text-center p-5 w-80 hover:scale-105 transition duration-300" >
    <img src={bb5} alt="" />
    <h1 className="font-bold bg-amber-300 mt-5 hover:text-blue-400 ">Lorem ipsum dolor, sit amet consectetur adipisicing elit.</h1>
    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ad cumque velit dolorem possimus magnam quas, assumenda 
      unde debitis error rerum molestias corporis nisi reprehenderit incidunt, laboriosam fuga doloribus reiciendis ullam.
    </p>
    <button className="border-2 rounded-3xl bg-amber-950 text-amber-50 px-5 mt-5 hover:bg-red-600">beta daba jaldi 😹</button>


 </div>

  </section>
        



        </>
    )
}
export default Home;
   
     