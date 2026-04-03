import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import { Link } from "react-router-dom";
import { 
  Wind, 
  Activity, 
  TrendingUp, 
  MapPin, 
  Bell, 
  Shield,
  Zap,
  BarChart3,
  Scan,
  ArrowRight
} from "lucide-react";
import heroImage from "@/assets/hero-bg.jpg";

const Index = () => {
  const features = [
    {
      icon: Activity,
      title: "Real-Time Monitoring",
      description: "Track PM2.5, CO2, CO, NO2, temperature, and humidity in real-time",
      link: "/dashboard"
    },
    {
      icon: TrendingUp,
      title: "Historical Trends",
      description: "Analyze pollution patterns with interactive time-series charts",
      link: "/trends"
    },
    {
      icon: MapPin,
      title: "Regional Comparison",
      description: "Compare air quality across different areas of Bhubaneswar",
      link: "/regional"
    },
    {
      icon: Bell,
      title: "Smart Alerts",
      description: "Get notified when pollutants exceed safe thresholds",
      link: "/dashboard"
    },
    {
      icon: Scan,
      title: "AI Sensor Scanner",
      description: "Detect sensor faults using advanced AI technology",
      link: "/scanner"
    },
    {
      icon: Shield,
      title: "Health Recommendations",
      description: "Personalized health tips based on current air quality",
      link: "/dashboard"
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div 
          className="absolute inset-0 z-0 opacity-10"
          style={{
            backgroundImage: `url(${heroImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 z-0 bg-[var(--gradient-hero)]" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 mb-6 animate-fade-in">
              <Wind className="h-5 w-5 text-primary" />
              <span className="text-sm font-semibold text-primary">Monitoring Bhubaneswar</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent animate-fade-in">
              Breathe Easy with AirSense+
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 animate-fade-in">
              Real-time air quality monitoring, intelligent alerts, and personalized health recommendations for Bhubaneswar
            </p>
            
            <div className="flex flex-wrap gap-4 justify-center animate-fade-in">
              <Link to="/dashboard">
                <Button size="lg" className="bg-gradient-to-r from-primary to-secondary text-white font-semibold text-lg px-8 hover:scale-105 transition-transform">
                  View Dashboard
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/premium">
                <Button size="lg" variant="outline" className="font-semibold text-lg px-8 hover:scale-105 transition-transform">
                  View Premium Plans
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Powerful Features</h2>
            <p className="text-xl text-muted-foreground">Everything you need to monitor and improve air quality</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Link key={index} to={feature.link}>
                <Card className="p-6 h-full hover:shadow-xl transition-all duration-300 hover:-translate-y-2 cursor-pointer group">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <feature.icon className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <Card className="p-6 text-center bg-gradient-to-br from-primary/5 to-transparent">
              <BarChart3 className="h-12 w-12 mx-auto mb-4 text-primary" />
              <div className="text-4xl font-bold mb-2">6</div>
              <div className="text-muted-foreground">Pollutants Tracked</div>
            </Card>
            <Card className="p-6 text-center bg-gradient-to-br from-secondary/5 to-transparent">
              <MapPin className="h-12 w-12 mx-auto mb-4 text-secondary" />
              <div className="text-4xl font-bold mb-2">15+</div>
              <div className="text-muted-foreground">Regions Covered</div>
            </Card>
            <Card className="p-6 text-center bg-gradient-to-br from-accent/5 to-transparent">
              <Zap className="h-12 w-12 mx-auto mb-4 text-accent" />
              <div className="text-4xl font-bold mb-2">24/7</div>
              <div className="text-muted-foreground">Real-Time Updates</div>
            </Card>
            <Card className="p-6 text-center bg-gradient-to-br from-primary/5 to-transparent">
              <Shield className="h-12 w-12 mx-auto mb-4 text-primary" />
              <div className="text-4xl font-bold mb-2">99.9%</div>
              <div className="text-muted-foreground">Uptime</div>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            Start Monitoring Today
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join thousands of users who trust AirSense+ for accurate air quality monitoring
          </p>
          <Link to="/dashboard">
            <Button size="lg" variant="secondary" className="font-semibold text-lg px-8 hover:scale-105 transition-transform">
              Get Started Free
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-muted/30">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Wind className="h-6 w-6 text-primary" />
            <span className="text-2xl font-bold">AirSense+</span>
          </div>
          <p className="text-muted-foreground">
            © 2024 AirSense+. Making Bhubaneswar's air quality transparent.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
