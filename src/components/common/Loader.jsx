
import { Loader2 } from "lucide-react";

export default function Loader() {
  return (
    <div
      role="status"
      className="flex min-h-screen flex-col
                 items-center justify-center gap-4"
    >
      <Loader2
        size={36}
        className="animate-spin text-primary"
      />

      <p className="text-sm text-muted">
        Loading SkillSwap...
      </p>
    </div>
  );
}
