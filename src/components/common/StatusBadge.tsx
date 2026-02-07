import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  status: "pending" | "confirmed" | "completed" | "cancelled";
}

const statusConfig = {
  pending: { label: "Pending", className: "bg-warning/10 text-warning border-warning/20 hover:bg-warning/10" },
  confirmed: { label: "Confirmed", className: "bg-info/10 text-info border-info/20 hover:bg-info/10" },
  completed: { label: "Completed", className: "bg-success/10 text-success border-success/20 hover:bg-success/10" },
  cancelled: { label: "Cancelled", className: "bg-destructive/10 text-destructive border-destructive/20 hover:bg-destructive/10" },
};

export default function StatusBadge({ status }: StatusBadgeProps) {
  const config = statusConfig[status];
  return (
    <Badge variant="outline" className={cn("font-medium text-xs", config.className)}>
      {config.label}
    </Badge>
  );
}
