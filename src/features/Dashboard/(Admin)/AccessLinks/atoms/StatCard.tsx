import Text from "@/shared/components/atoms/Text";
import Title from "@/shared/components/atoms/Title";

interface Props {
  title: string;
  value: number;
}

const StatCard = ({ title, value }: Props) => {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-4 sm:p-5">
      <Text size="xs" variant="secondary">
        {title}
      </Text>

      <Title size="xl" variant="black" className="mt-1 font-bold">
        {value}
      </Title>
    </div>
  );
};

export default StatCard;
