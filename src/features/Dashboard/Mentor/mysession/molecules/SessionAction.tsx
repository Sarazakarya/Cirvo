import Link from "next/link";
import { useTranslations } from "next-intl";
import { Button, buttonVariants } from "@/components/ui/button";
import type { MentorSession } from "../types/SessionType";

const SessionAction = ({ session }: { session: MentorSession }) => {
  const t = useTranslations("dashboard.mySessions.actions");

  if (session.status === "done") {
    return (
      <Link
        href={`/mentor/recordings?session=${session.id}`}
        className={buttonVariants({ variant: "outline" })}
      >
        {t("recording")}
      </Link>
    );
  }

  if (session.status === "today") {
    return (
      <Link href="/mentor/virtual-office" className={buttonVariants()}>
        {t("join")}
      </Link>
    );
  }

  return (
    <Button type="button" variant="outline">
      {t("details")}
    </Button>
  );
};

export default SessionAction;
