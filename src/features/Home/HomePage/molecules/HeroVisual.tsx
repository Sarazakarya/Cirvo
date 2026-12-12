import Image from "next/image";
import { HeroImage } from "@/assets/images/img";

const HeroVisual = () => {
  return (
    <div className="relative mx-auto w-full max-w-lg">
      <div className="relative aspect-4/3 overflow-hidden rounded-3xl bg-linear-to-br from-[#2a1f7a] via-[#3b2fb0] to-[#1d4fb8] p-4 shadow-2xl">
        <Image
          src={HeroImage}
          alt="Cirvo meeting preview"
          fill
          priority
          className="rounded-2xl object-cover"
          sizes="(max-width: 768px) 100vw, 512px"
        />
      </div>
    </div>
  );
};

export default HeroVisual;
