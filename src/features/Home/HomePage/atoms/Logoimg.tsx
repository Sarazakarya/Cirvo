import { Logo3D } from "@/assets/images/img";
import Image from "next/image";

const Logoimg = () => {
  return (
    <Image
      src={Logo3D}
      alt="Cirvo Logo"
      height={45}
      priority
      className="h-auto w-auto object-contain"
    />
  );
};

export default Logoimg;
