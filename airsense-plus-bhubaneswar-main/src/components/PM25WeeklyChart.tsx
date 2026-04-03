import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, AlertTriangle } from "lucide-react";
import { WeeklyData } from "@/hooks/usePM25Data";
import { format } from "date-fns";

interface PM25WeeklyChartProps {
  data: WeeklyData;
  getAQIStatus: (value: number) => { label: string; color: string };
}

const PM25WeeklyChart = ({ data, getAQIStatus }: PM25WeeklyChartProps) => {
  const maxValue = Math.max(...data.data.map(d => d.value));
  const peakStatus = getAQIStatus(data.peakValue);
  
  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold">Week {data.weekNumber} PM2.5 Levels</h2>
          <p className="text-sm text-muted-foreground">
            {format(data.startDate, "MMM d")} - {format(data.endDate, "MMM d, yyyy")}
          </p>
        </div>
        <div className="text-right">
          <div className="flex items-center gap-2 mb-1">
            <TrendingUp className="h-4 w-4 text-primary" />
            <span className="text-sm text-muted-foreground">Peak Value</span>
          </div>
          <div className="text-3xl font-bold" style={{ color: peakStatus.color }}>
            {data.peakValue}
            <span className="text-sm ml-1 text-muted-foreground">μg/m³</span>
          </div>
          <Badge 
            className="mt-1" 
            style={{ backgroundColor: peakStatus.color, color: "white" }}
          >
            {peakStatus.label}
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-2 mb-6">
        {data.data.map((point, i) => {
          const heightPercent = (point.value / maxValue) * 100;
          const status = getAQIStatus(point.value);
          
          return (
            <div key={i} className="flex flex-col items-center gap-2">
              <div className="relative w-full h-48 flex items-end">
                <div 
                  className="w-full rounded-t-lg transition-all hover:opacity-80 cursor-pointer relative group"
                  style={{ 
                    height: `${heightPercent}%`,
                    backgroundColor: status.color,
                    minHeight: "20px"
                  }}
                >
                  {point.peak && (
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2">
                      <AlertTriangle className="h-5 w-5 text-destructive animate-pulse" />
                    </div>
                  )}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-white font-bold text-sm">{point.value}</span>
                  </div>
                </div>
              </div>
              <div className="text-center">
                <div className="text-xs font-semibold">
                  {format(point.timestamp, "EEE")}
                </div>
                <div className="text-xs text-muted-foreground">
                  {format(point.timestamp, "d")}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-2 gap-4 pt-4 border-t">
        <div>
          <p className="text-sm text-muted-foreground mb-1">Weekly Average</p>
          <p className="text-2xl font-bold">{data.averageValue} <span className="text-sm">μg/m³</span></p>
        </div>
        <div>
          <p className="text-sm text-muted-foreground mb-1">Peak Date</p>
          <p className="text-2xl font-bold">{format(data.peakDate, "EEE, MMM d")}</p>
        </div>
      </div>
    </Card>
  );
};

export default PM25WeeklyChart;
