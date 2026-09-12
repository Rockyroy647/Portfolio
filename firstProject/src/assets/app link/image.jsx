import { useEffect, useState } from "react";

import rntu from "./rntu.jpg";
import rntu1 from "./rntu1.jpg";
import rntu2 from "./rntu2.jpg";

function Image() {

  const images = [rntu, rntu1, rntu2];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 8000);

    return () => clearInterval(timer);
  }, []);
  return (
    <>
    <h1>this is img page</h1>
      <div className="mt-5">
      <img
        src={images[current]}
        alt="RNTU"
        className="w-full h-96 object-cover"
      />
    </div>
    </>
  );
}

export default Image;