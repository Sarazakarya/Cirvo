import Container from "../atoms/Container";
import { partners } from "../data/home";

const PartnersStrip = () => {
  return (
    <div className="border-y border-border">
      <Container className="space-y-3 py-6">
        <ul className="ds-text-secondary flex flex-wrap items-center justify-between gap-x-8 gap-y-2 text-sm font-semibold">
          {partners.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </Container>
    </div>
  );
};

export default PartnersStrip;
