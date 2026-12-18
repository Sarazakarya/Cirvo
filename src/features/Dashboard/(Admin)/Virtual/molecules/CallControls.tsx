
"use client";

import { useState } from "react";
import {
  Hand,
  MessageSquare,
  Mic,
  MicOff,
  MonitorUp,
  PhoneOff,
  Video,
  VideoOff,
} from "lucide-react";
import { useTranslations } from "next-intl";

import GlassPanel from "../atoms/GlassPanel";
import ControlButton from "../atoms/ControlButton";

const CallControls = () => {
  const t = useTranslations("dashboard.virtualOffice.controls");

  const [micOn, setMicOn] = useState(true);
  const [cameraOn, setCameraOn] = useState(false);
  const [handRaised, setHandRaised] = useState(false);
  const [sharing, setSharing] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);

  return (
    <GlassPanel className="flex items-center gap-2 p-2">
      <button
        type="button"
        className="flex h-9 items-center gap-2 rounded-lg bg-[#dc2626] px-3 text-xs font-semibold text-white hover:bg-[#b91c1c]"
      >
        <PhoneOff className="size-4" />
        {t("leave")}
      </button>

      <ControlButton
        label={t("microphone")}
        pressed={micOn}
        onClick={() => setMicOn(!micOn)}
        icon={micOn ? <Mic className="size-4" /> : <MicOff className="size-4" />}
      />

      <ControlButton
        label={t("camera")}
        danger={!cameraOn}
        onClick={() => setCameraOn(!cameraOn)}
        icon={
          cameraOn ? <Video className="size-4" /> : <VideoOff className="size-4" />
        }
      />

      <ControlButton
        label={t("raiseHand")}
        pressed={handRaised}
        onClick={() => setHandRaised(!handRaised)}
        icon={<Hand className="size-4" />}
      />

      <ControlButton
        label={t("shareScreen")}
        pressed={sharing}
        onClick={() => setSharing(!sharing)}
        icon={<MonitorUp className="size-4" />}
      />

      <ControlButton
        label={t("chat")}
        pressed={chatOpen}
        onClick={() => setChatOpen(!chatOpen)}
        icon={<MessageSquare className="size-4" />}
      />
    </GlassPanel>
  );
};

export default CallControls;
