import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Navbar from "@/components/Navbar";
import { Calendar, TrendingUp } from "lucide-react";
import { usePM25Data } from "@/hooks/usePM25Data";
import PM25WeeklyChart from "@/components/PM25WeeklyChart";
import PM25MonthlyChart from "@/components/PM25MonthlyChart";

const Trends = () => {
  const {
    currentView,
    setCurrentView,
    selectedWeek,
    setSelectedWeek,
    selectedMonth,
    setSelectedMonth,
    weeklyData,
    monthlyData,
    getAQIStatus,
  } = usePM25Data();

  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 pt-24 pb-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            PM2.5 Peak Analysis Dashboard
          </h1>
          <p className="text-muted-foreground">Track and analyze PM2.5 pollution peaks over time</p>
        </div>

        <Tabs value={currentView} onValueChange={(v) => setCurrentView(v as "weekly" | "monthly")} className="mb-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
            <TabsList className="grid w-full sm:w-auto grid-cols-2">
              <TabsTrigger value="weekly" className="gap-2">
                <Calendar className="h-4 w-4" />
                Weekly View
              </TabsTrigger>
              <TabsTrigger value="monthly" className="gap-2">
                <TrendingUp className="h-4 w-4" />
                Monthly View
              </TabsTrigger>
            </TabsList>

            {currentView === "weekly" && (
              <Select value={selectedWeek.toString()} onValueChange={(v) => setSelectedWeek(parseInt(v))}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Select week" />
                </SelectTrigger>
                <SelectContent>
                  {Array.from({ length: 52 }, (_, i) => i + 1).map((week) => (
                    <SelectItem key={week} value={week.toString()}>
                      Week {week}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}

            {currentView === "monthly" && (
              <Select value={selectedMonth.toString()} onValueChange={(v) => setSelectedMonth(parseInt(v))}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Select month" />
                </SelectTrigger>
                <SelectContent>
                  {months.map((month, i) => (
                    <SelectItem key={i} value={i.toString()}>
                      {month}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          </div>

          <TabsContent value="weekly" className="space-y-6">
            {weeklyData && (
              <>
                <PM25WeeklyChart data={weeklyData} getAQIStatus={getAQIStatus} />
                
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                  <Card className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-3 h-3 rounded-full bg-[hsl(var(--aqi-good))]" />
                      <span className="text-sm font-semibold">Good Days</span>
                    </div>
                    <p className="text-2xl font-bold">
                      {weeklyData.data.filter(d => d.value <= 50).length}
                    </p>
                    <p className="text-xs text-muted-foreground">PM2.5 ≤ 50 μg/m³</p>
                  </Card>
                  
                  <Card className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-3 h-3 rounded-full bg-[hsl(var(--aqi-moderate))]" />
                      <span className="text-sm font-semibold">Moderate Days</span>
                    </div>
                    <p className="text-2xl font-bold">
                      {weeklyData.data.filter(d => d.value > 50 && d.value <= 100).length}
                    </p>
                    <p className="text-xs text-muted-foreground">PM2.5 51-100 μg/m³</p>
                  </Card>
                  
                  <Card className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-3 h-3 rounded-full bg-[hsl(var(--aqi-poor))]" />
                      <span className="text-sm font-semibold">Unhealthy Days</span>
                    </div>
                    <p className="text-2xl font-bold">
                      {weeklyData.data.filter(d => d.value > 100).length}
                    </p>
                    <p className="text-xs text-muted-foreground">PM2.5 &gt; 100 μg/m³</p>
                  </Card>
                </div>
              </>
            )}
          </TabsContent>

          <TabsContent value="monthly" className="space-y-6">
            {monthlyData && (
              <PM25MonthlyChart data={monthlyData} getAQIStatus={getAQIStatus} />
            )}
          </TabsContent>
        </Tabs>

        <Card className="p-6">
          <h3 className="text-xl font-bold mb-4">AQI Reference Guide</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded" style={{ backgroundColor: "hsl(var(--aqi-good))" }} />
              <div>
                <p className="font-semibold">Good</p>
                <p className="text-xs text-muted-foreground">0-50 μg/m³</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded" style={{ backgroundColor: "hsl(var(--aqi-moderate))" }} />
              <div>
                <p className="font-semibold">Moderate</p>
                <p className="text-xs text-muted-foreground">51-100 μg/m³</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded" style={{ backgroundColor: "hsl(var(--aqi-unhealthy))" }} />
              <div>
                <p className="font-semibold">Unhealthy</p>
                <p className="text-xs text-muted-foreground">101-150 μg/m³</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded" style={{ backgroundColor: "hsl(var(--aqi-poor))" }} />
              <div>
                <p className="font-semibold">Poor</p>
                <p className="text-xs text-muted-foreground">&gt;150 μg/m³</p>
              </div>
            </div>
          </div>
        </Card>
      </main>
    </div>
  );
};

export default Trends;
