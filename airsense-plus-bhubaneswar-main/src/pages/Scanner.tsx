import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import { Scan, Upload, Camera, CheckCircle2, XCircle, X } from "lucide-react";
import { useState, useRef, useCallback, ChangeEvent } from "react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

const Scanner = () => {
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<"healthy" | "faulty" | null>(null);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleScan = async () => {
    if (!capturedImage) {
      toast({
        title: "No Image",
        description: "Please capture or upload an image first",
        variant: "destructive",
      });
      return;
    }

    setIsScanning(true);
    setScanResult(null);
    
    try {
      const { data, error } = await supabase.functions.invoke('analyze-sensor-image', {
        body: { image: capturedImage }
      });

      if (error) throw error;

      const result = data.fault_detected ? "faulty" : "healthy";
      setScanResult(result);
      
      toast({
        title: result === "healthy" ? "Sensor is Healthy" : "Fault Detected",
        description: data.analysis.substring(0, 150) + "...",
      });
    } catch (error: any) {
      console.error('Error analyzing image:', error);
      toast({
        title: "Analysis Failed",
        description: error.message || "Failed to analyze sensor image",
        variant: "destructive",
      });
    } finally {
      setIsScanning(false);
    }
  };

  const openCamera = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: "environment" } 
      });
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        streamRef.current = stream;
      }
      setIsCameraOpen(true);
    } catch (error) {
      console.error("Error accessing camera:", error);
      toast({
        title: "Camera Error",
        description: "Unable to access camera. Please check permissions.",
        variant: "destructive",
      });
    }
  }, [toast]);

  const closeCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setIsCameraOpen(false);
  }, []);

  const captureImage = useCallback(() => {
    if (videoRef.current) {
      const canvas = document.createElement("canvas");
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      const ctx = canvas.getContext("2d");
      
      if (ctx) {
        ctx.drawImage(videoRef.current, 0, 0);
        const imageData = canvas.toDataURL("image/jpeg");
        setCapturedImage(imageData);
        closeCamera();
        handleScan();
      }
    }
  }, [closeCamera]);

  const handleFileInput = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const imageData = event.target?.result as string;
        setCapturedImage(imageData);
        handleScan();
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerNativeCamera = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 pt-24 pb-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            AI Sensor Scanner
          </h1>
          <p className="text-muted-foreground">Detect physical faults in your sensors using AI</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="p-8">
            <div className="text-center mb-6">
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                {isScanning ? (
                  <Scan className="h-10 w-10 text-white animate-pulse" />
                ) : (
                  <Camera className="h-10 w-10 text-white" />
                )}
              </div>
              <h2 className="text-2xl font-bold mb-2">Upload Sensor Image</h2>
              <p className="text-muted-foreground">Our AI will analyze the sensor for any physical damage</p>
            </div>

            <div className="space-y-4">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                capture="environment"
                onChange={handleFileInput}
                className="hidden"
              />
              
              <div 
                className="border-2 border-dashed border-border rounded-lg p-12 text-center hover:border-primary transition-colors cursor-pointer"
                onClick={triggerNativeCamera}
              >
                <Upload className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-sm text-muted-foreground mb-2">Click to upload or capture photo</p>
                <p className="text-xs text-muted-foreground">PNG, JPG up to 10MB</p>
              </div>

              <div className="flex gap-4">
                <Button 
                  className="flex-1 bg-gradient-to-r from-primary to-secondary text-white font-semibold"
                  onClick={handleScan}
                  disabled={isScanning}
                >
                  {isScanning ? "Scanning..." : "Start AI Scan"}
                </Button>
                <Button 
                  variant="outline" 
                  className="flex-1"
                  onClick={triggerNativeCamera}
                >
                  <Camera className="h-4 w-4 mr-2" />
                  Use Camera
                </Button>
              </div>
            </div>

            {scanResult && (
              <div className={`mt-6 p-4 rounded-lg ${
                scanResult === "healthy" 
                  ? "bg-[hsl(var(--aqi-good))]/10 border border-[hsl(var(--aqi-good))]" 
                  : "bg-[hsl(var(--aqi-poor))]/10 border border-[hsl(var(--aqi-poor))]"
              }`}>
                <div className="flex items-center gap-3">
                  {scanResult === "healthy" ? (
                    <CheckCircle2 className="h-6 w-6 text-[hsl(var(--aqi-good))]" />
                  ) : (
                    <XCircle className="h-6 w-6 text-[hsl(var(--aqi-poor))]" />
                  )}
                  <div>
                    <p className="font-semibold">
                      {scanResult === "healthy" ? "Sensor is Healthy" : "Fault Detected"}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {scanResult === "healthy" 
                        ? "All components functioning normally" 
                        : "Physical damage detected on sensor casing"}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </Card>

          <div className="space-y-6">
            <Card className="p-6">
              <h3 className="text-xl font-bold mb-4">How It Works</h3>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary flex-shrink-0">
                    1
                  </div>
                  <div>
                    <p className="font-semibold mb-1">Upload Image</p>
                    <p className="text-sm text-muted-foreground">Take a clear photo of your sensor from all angles</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center font-bold text-secondary flex-shrink-0">
                    2
                  </div>
                  <div>
                    <p className="font-semibold mb-1">AI Analysis</p>
                    <p className="text-sm text-muted-foreground">Our AI model analyzes the sensor for physical faults</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center font-bold text-accent flex-shrink-0">
                    3
                  </div>
                  <div>
                    <p className="font-semibold mb-1">Get Results</p>
                    <p className="text-sm text-muted-foreground">Receive detailed report on sensor condition</p>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="text-xl font-bold mb-4">Detection Capabilities</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5" />
                  <span className="text-muted-foreground">Physical casing damage</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5" />
                  <span className="text-muted-foreground">Connector issues</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5" />
                  <span className="text-muted-foreground">LED indicator problems</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5" />
                  <span className="text-muted-foreground">Moisture or corrosion</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5" />
                  <span className="text-muted-foreground">Loose mounting hardware</span>
                </li>
              </ul>
            </Card>
          </div>
        </div>

        {/* Camera Modal */}
        {isCameraOpen && (
          <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
            <div className="relative w-full max-w-2xl">
              <Button
                variant="ghost"
                size="icon"
                className="absolute -top-12 right-0 text-white hover:bg-white/10"
                onClick={closeCamera}
              >
                <X className="h-6 w-6" />
              </Button>
              
              <div className="bg-card rounded-lg overflow-hidden">
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  className="w-full h-auto"
                />
                
                <div className="p-4 flex justify-center">
                  <Button
                    className="bg-gradient-to-r from-primary to-secondary text-white font-semibold"
                    onClick={captureImage}
                  >
                    <Camera className="h-4 w-4 mr-2" />
                    Capture & Scan
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Captured Image Preview */}
        {capturedImage && (
          <div className="fixed bottom-4 right-4 z-40">
            <Card className="p-2">
              <img 
                src={capturedImage} 
                alt="Captured sensor" 
                className="w-32 h-32 object-cover rounded"
              />
            </Card>
          </div>
        )}
      </main>
    </div>
  );
};

export default Scanner;
