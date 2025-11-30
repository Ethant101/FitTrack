import { Dumbbell } from "lucide-react";

/**
 * A loading spinner component displayed during page transitions.
 */
export default function Loading() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <Dumbbell className="h-8 w-8 animate-spin text-primary" />
    </div>
  );
}
