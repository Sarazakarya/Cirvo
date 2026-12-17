interface Props {
  initials: string;
  color: string;
}

const MemberAvatar = ({ initials, color }: Props) => (
  <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold text-white ${color}`}>
    {initials}
  </span>
);

export default MemberAvatar;
