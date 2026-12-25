import { useTranslations } from "next-intl";
import OnlinePanel from "../molecules/OnlinePanel";
import RoomIndicator from "../molecules/RoomIndicator";
import { callTails } from "../data/virtualOffice";
import VideoTile from "../molecules/VideoTile";
import CallControls from "../molecules/CallControls";
import StageHint from "../molecules/StageHint";
import Image from "next/image";
import { HeroImageMain } from "@/assets/images/img";

const OfficeStage = () => {
  const t = useTranslations("dashboard.virtualOffice.tiles");

  return (
    <div className="space-y-4">
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0b1a6b] via-[#14308f] to-[#1b3fae] shadow-lg">
        <div className="relative aspect-[4/3] md:aspect-[16/10]">
          <Image
            src={HeroImageMain}
            alt="Virtual office meeting"
            fill
            priority
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 1200px"
          />
        </div>

        <OnlinePanel className="absolute start-4 top-4 hidden w-52 md:block" />
        <RoomIndicator className="absolute end-4 top-4" />

        <div className="absolute inset-x-0 bottom-3 flex flex-col items-center gap-3 sm:bottom-4">
          <div className="hidden gap-3 sm:flex">
            {callTails.map((tile) => (
              <VideoTile
                key={tile.initials}
                initials={tile.initials}
                caption={t(tile.label)}
                colorClass={tile.colorClass}
              />
            ))}
          </div>

          <CallControls />
        </div>

        <StageHint className="absolute end-4 bottom-4 hidden w-56 xl:block" />
      </div>

      <OnlinePanel className="md:hidden" />
    </div>
  );
};

export default OfficeStage;
