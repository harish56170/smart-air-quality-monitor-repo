-- Create locations table to store map data
CREATE TABLE public.locations (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name text NOT NULL,
  latitude decimal NOT NULL,
  longitude decimal NOT NULL,
  description text,
  pm25_level decimal,
  location_type text,
  created_at timestamp with time zone NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.locations ENABLE ROW LEVEL SECURITY;

-- Allow everyone to view locations (public data)
CREATE POLICY "Locations are viewable by everyone" 
ON public.locations 
FOR SELECT 
USING (true);

-- Only authenticated users can insert locations
CREATE POLICY "Authenticated users can insert locations" 
ON public.locations 
FOR INSERT 
TO authenticated
WITH CHECK (true);

-- Insert some sample location data
INSERT INTO public.locations (name, latitude, longitude, description, pm25_level, location_type) VALUES
('Delhi Central', 28.6139, 77.2090, 'Central Delhi monitoring station', 156, 'monitoring_station'),
('Mumbai Coastal', 19.0760, 72.8777, 'Mumbai coastal area sensor', 89, 'monitoring_station'),
('Bangalore Tech Park', 12.9716, 77.5946, 'Bangalore tech hub sensor', 67, 'monitoring_station'),
('Kolkata Industrial', 22.5726, 88.3639, 'Industrial zone sensor', 134, 'monitoring_station'),
('Chennai Marina', 13.0827, 80.2707, 'Marina beach area sensor', 78, 'monitoring_station');