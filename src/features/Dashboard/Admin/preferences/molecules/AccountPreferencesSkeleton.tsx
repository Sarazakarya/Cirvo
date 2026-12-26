import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function AccountPreferencesSkeleton() {
  return (
    <div className="grid items-start gap-5 lg:grid-cols-2">
      <Card className="ds-bg-card rounded-2xl border-border">
        <CardContent className="space-y-4 p-6">
          <Skeleton className="h-5 w-24" />
          <Skeleton className="h-4 w-40" />
          <Skeleton className="h-10 w-full rounded-xl" />
          <Skeleton className="h-9 w-24 rounded-lg" />
        </CardContent>
      </Card>

      <Card className="ds-bg-card rounded-2xl border-border">
        <CardContent className="space-y-5 p-6">
          <Skeleton className="h-5 w-36" />

          <div className="space-y-4">
            {Array.from({ length: 5 }).map((_, index) => (
              <div
                key={index}
                className="flex items-center justify-between gap-4"
              >
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-4 w-20" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
