import Link from "next/link";
import { cn } from "@/lib/utils/utils";

interface Props {
  className?: string;
}

// small "C" mark + the word "cirvo", it links to the home page
const Logo = ({ className }: Props) => (
  <Link href="/" className={cn("text-foreground flex items-center gap-2 font-semibold", className)}>
    <svg viewBox="0 0 200 200" className="size-6" aria-hidden="true">
      <defs>
        <linearGradient id="logo-gradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8b6cff" />
          <stop offset="1" stopColor="#1fd1ff" />
        </linearGradient>
      </defs>
      <path
        d="M 150 50 A 70 70 0 1 0 150 150"
        fill="none"
        stroke="url(#logo-gradient)"
        strokeWidth="30"
        strokeLinecap="round"
      />
    </svg>
    <span className="text-lg">cirvo</span>
  </Link>
);

export default Logo;
