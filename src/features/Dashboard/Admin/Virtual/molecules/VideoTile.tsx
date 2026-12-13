import { cn } from "@/lib/utils/utils";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";

interface Props {
  initials: string;
  caption: string;
  colorClass: string;
}

const VideoTile = ({ initials, caption, colorClass }: Props) => (
  <div
    className={cn(
      "flex h-20 w-28 flex-col items-center justify-center gap-1 rounded-xl bg-gradient-to-br text-white shadow-md sm:h-24 sm:w-36",
      colorClass,
    )}
  >
    <Title as="h3" size="xl" variant="white">
      {initials}
    </Title>

    <Text size="xs" variant="white">
      {caption}
    </Text>
  </div>
);

export default VideoTile;