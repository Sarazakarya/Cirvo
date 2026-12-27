"use client";

import { ErrorState } from "@/core/ui-states";
import { useMembers } from "../hooks/useMembers";
import MembersHeader from "./MembersHeader";
import InviteMembersDialog from "./InviteMembersDialog";
import MembersContent from "./MembersContent";
import MembersSkeleton from "../molecules/MembersSkeleton";

export default function MembersPage({ orgId }: { orgId: string }) {
  const {
    members,
    isPending,
    isInviting,
    isError,
    refetch,
    dialogOpen,
    setDialogOpen,
    handleInvite,
    handleResend,
  } = useMembers(orgId);

  if (isPending) return <MembersSkeleton />;
  if (isError) return <ErrorState onRetry={() => void refetch()} />;

  return (
    <div>
      <MembersHeader
        count={members.length}
        onInvite={() => setDialogOpen(true)}
      />

      <MembersContent members={members} onResend={handleResend} />

      <InviteMembersDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        onSubmit={handleInvite}
        isSubmitting={isInviting}
      />
    </div>
  );
}
