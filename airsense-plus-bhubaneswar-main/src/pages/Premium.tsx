import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import { Check, Crown, Zap, Star } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

const Premium = () => {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();

  const handleSubscribe = async (planType: string, price: number) => {
    setSelectedPlan(planType);
    setIsProcessing(true);

    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        toast({
          title: "Authentication Required",
          description: "Please sign in to subscribe to a premium plan",
          variant: "destructive",
        });
        return;
      }

      // Create subscription
      const expiresAt = new Date();
      expiresAt.setMonth(expiresAt.getMonth() + 1); // 1 month subscription

      const { error } = await supabase
        .from('premium_subscriptions')
        .insert({
          user_id: user.id,
          plan_type: planType,
          status: 'active',
          expires_at: expiresAt.toISOString(),
        });

      if (error) throw error;

      toast({
        title: "Subscription Successful!",
        description: `You are now subscribed to the ${planType} plan. Welcome to premium!`,
      });

      // In a real app, you would integrate with a payment processor here
      // For demo purposes, we're just creating the subscription record

    } catch (error: any) {
      console.error('Error subscribing:', error);
      toast({
        title: "Subscription Failed",
        description: error.message || "Failed to process subscription",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
      setSelectedPlan(null);
    }
  };
  const plans = [
    {
      name: "Monthly",
      price: "₹99",
      period: "per month",
      icon: Zap,
      features: [
        "Real-time monitoring",
        "Email alerts",
        "7-day historical data",
        "Basic health recommendations",
        "Mobile app access",
      ],
      popular: false,
    },
    {
      name: "Semi-Annual",
      price: "₹599",
      period: "for 6 months",
      icon: Star,
      features: [
        "Everything in Monthly",
        "30-day historical data",
        "SMS + Email alerts",
        "Advanced analytics",
        "API access",
        "Priority support",
      ],
      popular: true,
      savings: "Save ₹195",
    },
    {
      name: "Annual",
      price: "₹999",
      period: "per year",
      icon: Crown,
      features: [
        "Everything in Semi-Annual",
        "Unlimited historical data",
        "Custom alert thresholds",
        "White-label reports",
        "Multiple sensor support",
        "Dedicated account manager",
        "Export data capabilities",
      ],
      popular: false,
      savings: "Save ₹589",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 pt-24 pb-12">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-primary/10 to-secondary/10 mb-4">
            <Crown className="h-5 w-5 text-primary" />
            <span className="text-sm font-semibold">Premium Plans</span>
          </div>
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Upgrade Your Experience
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Get advanced features, deeper insights, and priority support with AirSense+ Premium
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {plans.map((plan, index) => (
            <Card 
              key={index} 
              className={`relative p-8 ${
                plan.popular 
                  ? "border-2 border-primary shadow-xl scale-105" 
                  : "hover:shadow-lg"
              } transition-all`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-primary to-secondary text-white text-sm font-semibold">
                  Most Popular
                </div>
              )}
              
              {plan.savings && (
                <div className="absolute -top-4 right-4 px-3 py-1 rounded-full bg-[hsl(var(--aqi-good))] text-white text-xs font-semibold">
                  {plan.savings}
                </div>
              )}

              <div className="text-center mb-6">
                <div className={`inline-flex p-4 rounded-2xl mb-4 ${
                  plan.popular 
                    ? "bg-gradient-to-br from-primary to-secondary" 
                    : "bg-muted"
                }`}>
                  <plan.icon className={`h-8 w-8 ${plan.popular ? "text-white" : "text-primary"}`} />
                </div>
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <div className="mb-4">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-muted-foreground ml-2">{plan.period}</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className={`h-5 w-5 flex-shrink-0 ${
                      plan.popular ? "text-primary" : "text-secondary"
                    }`} />
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button 
                className={`w-full ${
                  plan.popular 
                    ? "bg-gradient-to-r from-primary to-secondary text-white font-semibold" 
                    : "bg-muted hover:bg-muted/80"
                }`}
                size="lg"
                onClick={() => handleSubscribe(plan.name.toLowerCase(), parseInt(plan.price.replace('₹', '')))}
                disabled={isProcessing}
              >
                {isProcessing && selectedPlan === plan.name.toLowerCase() 
                  ? 'Processing...' 
                  : plan.popular ? "Get Started" : "Choose Plan"}
              </Button>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card className="p-6 text-center">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Crown className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-bold mb-2">Premium Support</h3>
            <p className="text-sm text-muted-foreground">Get help from our expert team within 24 hours</p>
          </Card>
          <Card className="p-6 text-center">
            <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center mx-auto mb-4">
              <Zap className="h-6 w-6 text-secondary" />
            </div>
            <h3 className="font-bold mb-2">Real-time Alerts</h3>
            <p className="text-sm text-muted-foreground">Instant notifications when air quality changes</p>
          </Card>
          <Card className="p-6 text-center">
            <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
              <Star className="h-6 w-6 text-accent" />
            </div>
            <h3 className="font-bold mb-2">Advanced Analytics</h3>
            <p className="text-sm text-muted-foreground">Deep insights with custom reports and exports</p>
          </Card>
        </div>

        <Card className="p-8 bg-gradient-to-br from-primary/5 to-secondary/5">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold mb-4">Not sure which plan to choose?</h2>
            <p className="text-muted-foreground mb-6">
              Our team can help you find the perfect plan for your needs. Get in touch for a personalized recommendation.
            </p>
            <Button size="lg" className="bg-gradient-to-r from-primary to-secondary text-white font-semibold">
              Contact Sales
            </Button>
          </div>
        </Card>
      </main>
    </div>
  );
};

export default Premium;
