import LeftHero from "./LeftHero";
import RightHero from "./RightHero";
import MainBg from "../../src/assets/main-bg.jpg";

export default function HeroSection() {
  return (
    <div className="relative w-full min-h-screen">

      {/* Background Image */}
      <img
        src={MainBg}
        alt="Bridal Makeup Background"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Dark Overlay + Content */}
      <div className="absolute inset-0 bg-black/80 flex flex-col md:flex-row overflow-hidden">

        {/* LEFT SIDE */}
        <div className="w-full md:w-1/2 flex items-center justify-center">
          <LeftHero />
        </div>

        {/* RIGHT SIDE */}
        {/* <div className="w-full md:w-1/2 flex items-center justify-center "> */}
          <RightHero />
        {/* </div> */}

      </div>
    </div>
  );
}