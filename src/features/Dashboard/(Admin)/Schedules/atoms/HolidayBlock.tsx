import Text from "@/shared/components/atoms/Text";

interface Props {
  label: string;
  top: number;
  height: number;
}

const HolidayBlock = ({ label, top, height }: Props) => {
  return (
    <div
      className="bg-muted absolute inset-x-1 flex items-center justify-center rounded-md"
      style={{ top, height }}
    >
      <Text size="xs">{label}</Text>
    </div>
  );
};

export default HolidayBlock;
