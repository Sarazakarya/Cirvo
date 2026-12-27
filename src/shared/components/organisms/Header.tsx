import LocaleSwitcherContainer from "@/shared/components/molecule/LocaleSwitcherContainer";
import Logoimg from "../../../features/Home/HomePage/atoms/Logoimg";
import Container from "../../../features/Home/HomePage/atoms/Container";
import NavLinks from "../../../features/Home/HomePage/molecules/NavLinks";

import MobileMenu from "./MobileMenu";
import AuthButtons from "./AuthButtons";

const Header = () => (
  <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur">
    <Container className="flex h-16 items-center justify-between gap-4">
      <Logoimg />

      <NavLinks className="hidden lg:flex" />

      <div className="hidden items-center gap-2 lg:flex">
        <LocaleSwitcherContainer />
        <AuthButtons />
      </div>

      {/* mobile */}
      <MobileMenu className="lg:hidden" />
    </Container>
  </header>
);

export default Header;
