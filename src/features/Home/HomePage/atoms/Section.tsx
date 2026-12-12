import type { ReactNode } from "react";
import { cn } from "@/lib/utils/utils";
import Container from "./Container";

interface Props {
  children: ReactNode;
  className?: string;
  id?: string;
}

const Section = ({ children, className, id }: Props) => (
  <section id={id} className={cn("py-14 sm:py-20", className)}>
    <Container>{children}</Container>
  </section>
);

export default Section;
