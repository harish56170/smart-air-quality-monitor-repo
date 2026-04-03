import { useState, useEffect } from "react";

export interface PM25DataPoint {
  timestamp: Date;
  value: number;
  peak: boolean;
}

export interface WeeklyData {
  weekNumber: number;
  startDate: Date;
  endDate: Date;
  peakValue: number;
  peakDate: Date;
  averageValue: number;
  data: PM25DataPoint[];
}

export interface MonthlyData {
  month: string;
  year: number;
  peakValue: number;
  peakDate: Date;
  averageValue: number;
  weeklyBreakdown: WeeklyData[];
}

const generateWeeklyData = (weekNumber: number, year: number): WeeklyData => {
  const data: PM25DataPoint[] = [];
  const startDate = new Date(year, 0, 1 + (weekNumber - 1) * 7);
  const endDate = new Date(startDate);
  endDate.setDate(endDate.getDate() + 6);
  
  let peakValue = 0;
  let peakDate = startDate;
  let totalValue = 0;
  
  for (let i = 0; i < 7; i++) {
    const date = new Date(startDate);
    date.setDate(date.getDate() + i);
    const value = Math.floor(Math.random() * 80) + 20; // 20-100 range
    
    if (value > peakValue) {
      peakValue = value;
      peakDate = date;
    }
    
    totalValue += value;
    
    data.push({
      timestamp: date,
      value,
      peak: false,
    });
  }
  
  // Mark the peak
  const peakIndex = data.findIndex(d => d.timestamp.getTime() === peakDate.getTime());
  if (peakIndex !== -1) {
    data[peakIndex].peak = true;
  }
  
  return {
    weekNumber,
    startDate,
    endDate,
    peakValue,
    peakDate,
    averageValue: Math.round(totalValue / 7),
    data,
  };
};

const generateMonthlyData = (month: number, year: number): MonthlyData => {
  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];
  
  const weeksInMonth = 4;
  const weeklyBreakdown: WeeklyData[] = [];
  let peakValue = 0;
  let peakDate = new Date(year, month, 1);
  let totalAverage = 0;
  
  for (let i = 0; i < weeksInMonth; i++) {
    const weekData = generateWeeklyData(i + 1, year);
    weeklyBreakdown.push(weekData);
    
    if (weekData.peakValue > peakValue) {
      peakValue = weekData.peakValue;
      peakDate = weekData.peakDate;
    }
    
    totalAverage += weekData.averageValue;
  }
  
  return {
    month: monthNames[month],
    year,
    peakValue,
    peakDate,
    averageValue: Math.round(totalAverage / weeksInMonth),
    weeklyBreakdown,
  };
};

export const usePM25Data = () => {
  const [currentView, setCurrentView] = useState<"weekly" | "monthly">("weekly");
  const [selectedWeek, setSelectedWeek] = useState<number>(1);
  const [selectedMonth, setSelectedMonth] = useState<number>(new Date().getMonth());
  const [selectedYear] = useState<number>(new Date().getFullYear());
  
  const [weeklyData, setWeeklyData] = useState<WeeklyData | null>(null);
  const [monthlyData, setMonthlyData] = useState<MonthlyData | null>(null);
  
  useEffect(() => {
    if (currentView === "weekly") {
      setWeeklyData(generateWeeklyData(selectedWeek, selectedYear));
    }
  }, [currentView, selectedWeek, selectedYear]);
  
  useEffect(() => {
    if (currentView === "monthly") {
      setMonthlyData(generateMonthlyData(selectedMonth, selectedYear));
    }
  }, [currentView, selectedMonth, selectedYear]);
  
  const getAQIStatus = (value: number): { label: string; color: string } => {
    if (value <= 50) return { label: "Good", color: "hsl(var(--aqi-good))" };
    if (value <= 100) return { label: "Moderate", color: "hsl(var(--aqi-moderate))" };
    if (value <= 150) return { label: "Unhealthy", color: "hsl(var(--aqi-unhealthy))" };
    return { label: "Poor", color: "hsl(var(--aqi-poor))" };
  };
  
  return {
    currentView,
    setCurrentView,
    selectedWeek,
    setSelectedWeek,
    selectedMonth,
    setSelectedMonth,
    weeklyData,
    monthlyData,
    getAQIStatus,
  };
};
