import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Calendar } from "lucide-react";
import { MonthlyData } from "@/hooks/usePM25Data";
import { format } from "date-fns";

interface PM25MonthlyChartProps {
  data: MonthlyData;
  getAQIStatus: (value: number) => { label: string; color: string };
}

const PM25MonthlyChart = ({ data, getAQIStatus }: PM25MonthlyChartProps) => {
  const maxValue = Math.max(...data.weeklyBreakdown.map(w => w.peakValue));
  const peakStatus = getAQIStatus(data.peakValue);
  
  return (
    <div className="space-y-6">
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold">{data.month} {data.year} Overview</h2>
            <p className="text-sm text-muted-foreground">Monthly PM2.5 analysis with weekly breakdown</p>
          </div>
          <div className="text-right">
            <div className="flex items-center gap-2 mb-1">
              <TrendingUp className="h-4 w-4 text-primary" />
              <span className="text-sm text-muted-foreground">Monthly Peak</span>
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

        <div className="grid grid-cols-4 gap-4 mb-6">
          {data.weeklyBreakdown.map((week, i) => {
            const heightPercent = (week.peakValue / maxValue) * 100;
            const status = getAQIStatus(week.peakValue);
            
            return (
              <div key={i} className="flex flex-col gap-2">
                <div className="h-40 flex items-end">
                  <div 
                    className="w-full rounded-t-lg transition-all hover:opacity-80 cursor-pointer relative group"
                    style={{ 
                      height: `${heightPercent}%`,
                      backgroundColor: status.color,
                      minHeight: "24px"
                    }}
                  >
                    <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="text-white font-bold text-lg">{week.peakValue}</span>
                      <span className="text-white text-xs">Peak</span>
                    </div>
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-sm font-semibold">Week {week.weekNumber}</div>
                  <div className="text-xs text-muted-foreground">
                    Avg: {week.averageValue}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-3 gap-4 pt-4 border-t">
          <div>
            <p className="text-sm text-muted-foreground mb-1">Monthly Average</p>
            <p className="text-2xl font-bold">{data.averageValue} <span className="text-sm">μg/m³</span></p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-1">Peak Date</p>
            <p className="text-2xl font-bold">{format(data.peakDate, "MMM d, yyyy")}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-1">Status</p>
            <Badge className="text-base" style={{ backgroundColor: peakStatus.color, color: "white" }}>
              {peakStatus.label}
            </Badge>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {data.weeklyBreakdown.map((week, i) => {
          const status = getAQIStatus(week.peakValue);
          return (
            <Card key={i} className="p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-primary" />
                  <h3 className="font-bold">Week {week.weekNumber}</h3>
                </div>
                <Badge style={{ backgroundColor: status.color, color: "white" }}>
                  {status.label}
                </Badge>
              </div>
              <div className="text-sm text-muted-foreground mb-2">
                {format(week.startDate, "MMM d")} - {format(week.endDate, "MMM d")}
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Peak</p>
                  <p className="font-bold text-lg">{week.peakValue} μg/m³</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Average</p>
                  <p className="font-bold text-lg">{week.averageValue} μg/m³</p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default PM25MonthlyChart;
