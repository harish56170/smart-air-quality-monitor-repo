import { Card } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface SensorCardProps {
  title: string;
  value: string;
  unit: string;
  icon: LucideIcon;
  status: "good" | "moderate" | "unhealthy" | "poor";
  trend?: "up" | "down" | "stable";
}

const SensorCard = ({ title, value, unit, icon: Icon, status, trend }: SensorCardProps) => {
  const statusColors = {
    good: "from-[hsl(var(--aqi-good))] to-[hsl(var(--aqi-good)_/_0.7)]",
    moderate: "from-[hsl(var(--aqi-moderate))] to-[hsl(var(--aqi-moderate)_/_0.7)]",
    unhealthy: "from-[hsl(var(--aqi-unhealthy))] to-[hsl(var(--aqi-unhealthy)_/_0.7)]",
    poor: "from-[hsl(var(--aqi-poor))] to-[hsl(var(--aqi-poor)_/_0.7)]",
  };

  const statusBg = {
    good: "bg-[hsl(var(--aqi-good)_/_0.1)]",
    moderate: "bg-[hsl(var(--aqi-moderate)_/_0.1)]",
    unhealthy: "bg-[hsl(var(--aqi-unhealthy)_/_0.1)]",
    poor: "bg-[hsl(var(--aqi-poor)_/_0.1)]",
  };

  return (
    <Card className={cn(
      "relative overflow-hidden p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-1",
      statusBg[status]
    )}>
      <div className={cn(
        "absolute top-0 right-0 w-32 h-32 bg-gradient-to-br rounded-full blur-3xl opacity-20",
        statusColors[status]
      )} />
      
      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <div className={cn(
            "p-3 rounded-xl bg-gradient-to-br",
            statusColors[status]
          )}>
            <Icon className="h-6 w-6 text-white" />
          </div>
          {trend && (
            <span className="text-xs font-medium px-2 py-1 rounded-full bg-background/50">
              {trend === "up" ? "↑" : trend === "down" ? "↓" : "→"}
            </span>
          )}
        </div>
        
        <h3 className="text-sm font-medium text-muted-foreground mb-2">{title}</h3>
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-bold text-foreground">{value}</span>
          <span className="text-sm text-muted-foreground">{unit}</span>
        </div>
      </div>
    </Card>
  );
};

export default SensorCard;
