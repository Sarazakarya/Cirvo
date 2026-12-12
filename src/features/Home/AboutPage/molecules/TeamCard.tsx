import { cn } from "@/lib/utils/utils";
import Text from "@/shared/components/atoms/Text";
import Title from "@/shared/components/atoms/Title";

interface Props {
  initials: string;
  name: string;
  role: string;
  bio: string;
  presence: string;
  dotClass: string;
}

const TeamCard = ({ initials, name, role, bio, presence, dotClass }: Props) => {
  return (
    <article className="ds-bg-card border-border overflow-hidden rounded-2xl border shadow-sm">
      <div className="relative flex h-32 items-center justify-center bg-linear-to-b from-brand via-cyan-500 to-info">
        <Text size="lg" variant="white" className="font-semibold">
          {initials}
        </Text>

        <div className="absolute inset-s-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-[#0e1535]/90 px-2.5 py-1">
          <span className={cn("size-1.5 rounded-full", dotClass)} />

          <Text size="xs" variant="white" className="font-medium">
            {presence}
          </Text>
        </div>
      </div>

      <div className="space-y-1.5 p-4">
        <Title as="h3" size="sm">
          {name}
        </Title>

        <Text size="xs" variant="blue" className="font-medium">
          {role}
        </Text>

        <Text size="xs" variant="secondary">
          {bio}
        </Text>
      </div>
    </article>
  );
};

export default TeamCard;
