import Text from "@/shared/components/atoms/Text";

interface Props {
  title: string;
  description: string;
}

const RoleCard = ({ title, description }: Props) => {
  return (
    <div className="ds-bg-role-card min-h-36 rounded-2xl p-5">
      <Text variant="white" size="sm" className="font-semibold">
        {title}
      </Text>

      <Text variant="white" size="xs" className="mt-3 leading-5">
        {description}
      </Text>
    </div>
  );
};

export default RoleCard;
