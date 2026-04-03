import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import { MapPin, TrendingUp, TrendingDown, Download } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useEffect, useState } from "react";
import { exportLocationDataToPDF } from "@/utils/pdfExport";
import { useToast } from "@/hooks/use-toast";

const Regional = () => {
  const { toast } = useToast();
  const [locations, setLocations] = useState<any[]>([]);
  
  useEffect(() => {
    const fetchLocations = async () => {
      const { data, error } = await supabase
        .from('locations')
        .select('*');
      
      if (data) {
        setLocations(data);
      }
    };
    
    fetchLocations();
  }, []);
  
  const regions = [
    { name: "Bhubaneswar Central", aqi: 45, status: "good", trend: "down" },
    { name: "Khandagiri", aqi: 52, status: "moderate", trend: "up" },
    { name: "Patia", aqi: 38, status: "good", trend: "down" },
    { name: "Nayapalli", aqi: 48, status: "good", trend: "stable" },
    { name: "Chandrasekharpur", aqi: 42, status: "good", trend: "down" },
    { name: "Saheed Nagar", aqi: 55, status: "moderate", trend: "up" },
  ];

  const handleExport = () => {
    if (locations.length > 0) {
      exportLocationDataToPDF(locations);
      toast({
        title: "PDF Exported",
        description: "Location data has been downloaded successfully",
      });
    } else {
      toast({
        title: "No Data",
        description: "No location data available to export",
        variant: "destructive",
      });
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "good": return "hsl(var(--aqi-good))";
      case "moderate": return "hsl(var(--aqi-moderate))";
      case "unhealthy": return "hsl(var(--aqi-unhealthy))";
      default: return "hsl(var(--aqi-good))";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 pt-24 pb-12">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Regional Comparison
            </h1>
            <p className="text-muted-foreground">Air quality across different areas of Bhubaneswar</p>
          </div>
          <Button
            onClick={handleExport}
            className="bg-gradient-to-r from-primary to-secondary text-white"
          >
            <Download className="h-4 w-4 mr-2" />
            Export Locations
          </Button>
        </div>

        <Card className="p-6 mb-8 bg-gradient-to-br from-muted/50 to-background">
          <div className="aspect-video bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <MapPin className="h-16 w-16 mx-auto mb-4 text-primary" />
              <p className="text-xl font-semibold mb-2">Interactive Map</p>
              <p className="text-muted-foreground">Pollution hotspots visualization</p>
            </div>
          </div>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {regions.map((region, index) => (
            <Card key={index} className="p-6 hover:shadow-lg transition-all">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-bold text-lg mb-1">{region.name}</h3>
                  <p className="text-sm text-muted-foreground capitalize">{region.status}</p>
                </div>
                {region.trend === "down" ? (
                  <TrendingDown className="h-5 w-5 text-[hsl(var(--aqi-good))]" />
                ) : region.trend === "up" ? (
                  <TrendingUp className="h-5 w-5 text-[hsl(var(--aqi-moderate))]" />
                ) : (
                  <div className="h-5 w-5 flex items-center justify-center text-muted-foreground">→</div>
                )}
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-bold" style={{ color: getStatusColor(region.status) }}>
                  {region.aqi}
                </span>
                <span className="text-muted-foreground">AQI</span>
              </div>
              <div className="mt-4 h-2 bg-muted rounded-full overflow-hidden">
                <div 
                  className="h-full rounded-full transition-all"
                  style={{ 
                    width: `${(region.aqi / 100) * 100}%`,
                    backgroundColor: getStatusColor(region.status)
                  }}
                />
              </div>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6">
            <h3 className="text-xl font-bold mb-4">Best Performing Areas</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded-lg bg-[hsl(var(--aqi-good))]/10">
                <span className="font-medium">Patia</span>
                <span className="text-[hsl(var(--aqi-good))] font-bold">38 AQI</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-[hsl(var(--aqi-good))]/10">
                <span className="font-medium">Chandrasekharpur</span>
                <span className="text-[hsl(var(--aqi-good))] font-bold">42 AQI</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-[hsl(var(--aqi-good))]/10">
                <span className="font-medium">Bhubaneswar Central</span>
                <span className="text-[hsl(var(--aqi-good))] font-bold">45 AQI</span>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="text-xl font-bold mb-4">Areas to Watch</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded-lg bg-[hsl(var(--aqi-moderate))]/10">
                <span className="font-medium">Saheed Nagar</span>
                <span className="text-[hsl(var(--aqi-moderate))] font-bold">55 AQI</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-[hsl(var(--aqi-moderate))]/10">
                <span className="font-medium">Khandagiri</span>
                <span className="text-[hsl(var(--aqi-moderate))] font-bold">52 AQI</span>
              </div>
            </div>
            <Button className="w-full mt-4 bg-gradient-to-r from-primary to-secondary text-white">
              View Detailed Report
            </Button>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Regional;
