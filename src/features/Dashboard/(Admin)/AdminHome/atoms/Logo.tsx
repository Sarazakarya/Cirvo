import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils/utils";
import { Logo3D } from "@/assets/images/img";

interface Props {
  className?: string;
}

const Logo = ({ className }: Props) => (
  <Link
    href="/"
    className={cn(
      "flex items-center gap-2 font-semibold text-foreground",
      className,
    )}
  >
    <Image src={Logo3D} alt="Cirvo logo" width={36} height={36} priority />

    <span className="text-lg">cirvo</span>
  </Link>
);

export default Logo;
