import type { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";

interface MetricCardProps {
  label: string;
  value: string;
  description: string;
  icon: LucideIcon;
  color: string;
}

export function MetricCard({
  label,
  value,
  description,
  icon: Icon,
  color,
}: MetricCardProps) {
  return (
    <Card className="p-5 transition hover:border-white/15">
      <div className="flex items-center justify-between">
        <p className="text-sm text-zinc-400">{label}</p>
        <Icon size={19} className={color} />
      </div>

      <p className="mt-5 text-3xl font-semibold tracking-tight">{value}</p>

      <p className="mt-2 text-xs text-zinc-500">{description}</p>
    </Card>
  );
}
