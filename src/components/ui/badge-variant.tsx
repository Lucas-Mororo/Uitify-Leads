import { cva } from "class-variance-authority";
import { Badge } from "./badge";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        new: "border-primary/20 bg-primary/10 text-primary",
        contacted: "border-warning/20 bg-warning/10 text-warning",
        qualified: "border-success/20 bg-success/10 text-success",
        lost: "border-destructive/20 bg-destructive/10 text-destructive",
        prospect: "border-muted/20 bg-muted/10 text-muted-foreground",
        proposal: "border-warning/20 bg-warning/10 text-warning",
        "closed-won": "border-success/20 bg-success/10 text-success",
        "closed-lost": "border-destructive/20 bg-destructive/10 text-destructive",
      },
    },
    defaultVariants: {
      variant: "new",
    },
  }
);

interface StatusBadgeProps {
  status: string;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const getVariant = (status: string) => {
    const normalized = status.toLowerCase().replace(/[^a-z]/g, "");
    switch (normalized) {
      case "new": return "new";
      case "contacted": return "contacted";
      case "qualified": return "qualified";
      case "lost": return "lost";
      case "prospect": return "prospect";
      case "proposal": return "proposal";
      case "closedwon": return "closed-won";
      case "closedlost": return "closed-lost";
      default: return "new";
    }
  };

  return (
    <Badge variant="outline" className={cn(badgeVariants({ variant: getVariant(status) }), className)}>
      {status}
    </Badge>
  );
}