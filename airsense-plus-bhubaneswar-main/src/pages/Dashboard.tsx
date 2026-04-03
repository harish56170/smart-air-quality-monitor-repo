import { Droplets, Wind, Thermometer, Activity, AlertTriangle, Leaf, Download } from "lucide-react";
import SensorCard from "@/components/SensorCard";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import { exportSensorDataToPDF } from "@/utils/pdfExport";
import { useToast } from "@/hooks/use-toast";

const Dashboard = () => {
  const { toast } = useToast();
  
  const sensorData = [
    { title: "PM2.5", value: "35", unit: "μg/m³", icon: Wind, status: "good" as const, trend: "down" as const },
    { title: "CO2", value: "420", unit: "ppm", icon: Activity, status: "good" as const, trend: "stable" as const },
    { title: "CO", value: "2.5", unit: "ppm", icon: AlertTriangle, status: "moderate" as const, trend: "up" as const },
    { title: "NO2", value: "45", unit: "ppb", icon: Leaf, status: "good" as const, trend: "down" as const },
    { title: "Temperature", value: "28", unit: "°C", icon: Thermometer, status: "good" as const, trend: "up" as const },
    { title: "Humidity", value: "65", unit: "%", icon: Droplets, status: "good" as const, trend: "stable" as const },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 pt-24 pb-12">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Real-Time Dashboard
            </h1>
            <p className="text-muted-foreground">Bhubaneswar, Odisha - Live monitoring</p>
          </div>
          <Button
            onClick={() => {
              const exportData = sensorData.map(s => ({
                name: s.title,
                value: parseFloat(s.value),
                unit: s.unit,
                status: s.status
              }));
              exportSensorDataToPDF(exportData);
              toast({
                title: "PDF Exported",
                description: "Sensor data has been downloaded successfully",
              });
            }}
            className="bg-gradient-to-r from-primary to-secondary text-white"
          >
            <Download className="h-4 w-4 mr-2" />
            Export Data
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {sensorData.map((sensor, index) => (
            <SensorCard key={index} {...sensor} />
          ))}
        </div>

        <Card className="p-6 bg-gradient-to-br from-card to-background">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold">Air Quality Index</h2>
            <span className="px-4 py-2 rounded-full bg-[hsl(var(--aqi-good))] text-white font-semibold text-lg">
              Good
            </span>
          </div>
          <p className="text-muted-foreground mb-4">
            Air quality is satisfactory, and air pollution poses little or no risk.
          </p>
          <div className="flex gap-4">
            <Button className="bg-gradient-to-r from-primary to-secondary text-white">
              View Details
            </Button>
            <Button variant="outline">
              Set Alerts
            </Button>
          </div>
        </Card>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6">
            <h3 className="text-xl font-bold mb-4">Health Recommendations</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-[hsl(var(--aqi-good))] mt-2" />
                <span className="text-muted-foreground">Outdoor activities are safe for everyone</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-[hsl(var(--aqi-good))] mt-2" />
                <span className="text-muted-foreground">Keep windows open for ventilation</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-[hsl(var(--aqi-good))] mt-2" />
                <span className="text-muted-foreground">No special precautions needed</span>
              </li>
            </ul>
          </Card>

          <Card className="p-6">
            <h3 className="text-xl font-bold mb-4">Recent Alerts</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                <div className="w-2 h-2 rounded-full bg-[hsl(var(--aqi-moderate))]" />
                <div className="flex-1">
                  <p className="font-medium">CO levels elevated</p>
                  <p className="text-sm text-muted-foreground">2 hours ago</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground text-center py-4">No critical alerts in the last 24 hours</p>
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
