import DekstopHero from "./DekstopHero";
import MobileHero from "./MobileHero";

export default function HeroSection() {
  return (
    <>
      {/* Desktop Hero */}
      <div className="hidden [@media(min-width:850px)]:flex w-full h-screen">
        <DekstopHero/>
      </div>

      {/* Mobile Hero */}
      <div className="[@media(min-width:850px)]:hidden w-full min-h-screen">
        <MobileHero/>
      </div>
    </>
  );
}