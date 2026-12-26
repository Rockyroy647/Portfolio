import { Fragment } from "react";
import img8 from "./m2.webp";
import img9 from "./m5.webp";
import img10 from "./movi3.webp";
import img11 from "./movi4.webp";
import img12 from "./movi5.webp";
import img13 from "./movi6.webp";
import img14 from "./movie1.webp";
import img15 from "./movie2.webp";

import img16 from "./pushpa3.jpeg";
import img17 from "./salmanbhai.jpeg";

import banner2 from "./banner2.avif"

function Home() {

  const movies = [

   {
    image:img8,
    name: "Vibe"
   },{
    image:img9,
    name:"resident evile"
   },{
      image: img10,
      name: "Movie 10"
    },
    {
      image: img11,
      name: "Movie 11"
    },
    {
      image: img12,
      name: "Movie 12"
    },
    {
      image: img13,
      name: "Movie 13"
    },

    {
      image: img14,
      name: "Movie 14"
    },
    {
      image: img15,
      name: "bhooat "
    },
    {
      image: img16,
      name: "Pushpa"
    },
    {
      image: img17,
      name: "Salman Khan Movie"
    }




  ];

  return (
    <>
    <div className="bg-gray-100 p-8">

      <h1 className="text-3xl font-bold mb-8">
        Recommended Movies
      </h1>


      <div className="grid grid-cols-4 gap-6 self-center">

        {movies.map((movie, index) => (

          <div
            key={index}
            className="bg-white rounded-xl overflow-hidden shadow-lg self-center"
          >
            

            

            <img
              src={movie.image}
              alt={movie.name}
              className="w-full h-160 object-cover"
            
              />

              
              <h2 className="text-xl font-bold self-center">
                {movie.name}
              </h2>


             
              <p className="text-gray-500 mt-1 justify-evenly" >
                Hindi • 2D
              </p>


              
              <button className="bg-orange-500 text-white px-10 py-2 rounded-lg mt-3 justify-evenly">
                Book Now
              </button>

            </div>
            
            

            
          
        ))}

      </div>

    </div>


<div>

  <img src={banner2} alt="" />
</div>







    <section>
      <div>




      </div>
    </section>


    


    
    
    </>
         
  );
}

export default Home; 