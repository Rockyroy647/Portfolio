import { useState } from "react";

import bb1 from "./component/bb1.avif";
import bb2 from "./component/bb2.avif";
import bb3 from "./component/bb3.avif";
import bb5 from "./component/bb5.avif";

function Routs() {
  // Card 1
  let [photo1, setPhoto1] = useState(bb1);
  let [big1, setBig1] = useState(false);

  // Card 2
  let [photo2, setPhoto2] = useState(bb2);
  let [big2, setBig2] = useState(false);

  // Card 3
  let [photo3, setPhoto3] = useState(bb3);
  let [big3, setBig3] = useState(false);

  function changeCard1() {
    setPhoto1(bb5);
    setBig1(!big1);
  }

  function changeCard2() {
    setPhoto2(bb1);
    setBig2(!big2);
  }

  function changeCard3() {
    setPhoto3(bb2);
    setBig3(!big3);
  }

  return (
    <>
      <section className="flex gap-10 flex-wrap justify-evenly text-center p-5">

        {/* CARD 1 */}
        <div className="border-2 rounded-3xl p-5 w-80">
          <img
            src={photo1}
            alt="card 1"
            className={`w-full transition duration-500 ${
              big1 ? "scale-125" : "scale-100"
            }`}
          />

          <h1 className="bg-amber-300 font-bold mt-5">
            Card One
          </h1>

          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Obcaecati quaerat velit laudantium exercitationem.
          </p>

          <button
            onClick={changeCard1}
            className="border-2 rounded-3xl bg-amber-950 text-amber-50 px-5 py-2 mt-5"
          >
            Book Now ☑️
          </button>
        </div>


        {/* CARD 2 */}
        <div className="border-2 rounded-3xl p-5 w-80">
          <img
            src={photo2}
            alt="card 2"
            className={`w-full transition duration-500 ${
              big2 ? "scale-125" : "scale-100"
            }`}
          />

          <h1 className="bg-amber-300 font-bold mt-5">
            Card Two
          </h1>

          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Asperiores voluptates culpa et nulla accusamus.
          </p>

          <button
            onClick={changeCard2}
            className="border-2 rounded-3xl bg-amber-950 text-amber-50 px-5 py-2 mt-5"
          >
            Book Now ☑️
          </button>
        </div>


        {/* CARD 3 */}
        <div className="border-2 rounded-3xl p-5 w-80">
          <img
            src={photo3}
            alt="card 3"
            className={`w-full transition duration-500 ${
              big3 ? "scale-125" : "scale-100"
            }`}
          />

          <h1 className="bg-amber-300 font-bold mt-5">
            Card Three
          </h1>

          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Ad cumque velit dolorem possimus magnam quas.
          </p>

          <button
            onClick={changeCard3}
            className="border-2 rounded-3xl bg-amber-950 text-amber-50 px-5 py-2 mt-5"
          >
            Book Now ☑️
          </button>
        </div>

      </section>
    </>
  );
}

export default Routs;