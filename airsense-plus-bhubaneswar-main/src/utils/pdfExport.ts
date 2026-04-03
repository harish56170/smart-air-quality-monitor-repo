import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

interface SensorData {
  name: string;
  value: number;
  unit: string;
  status: string;
}

interface LocationData {
  name: string;
  latitude: number;
  longitude: number;
  pm25_level: number | null;
  description: string | null;
}

export const exportSensorDataToPDF = (sensorData: SensorData[]) => {
  const doc = new jsPDF();
  
  // Add title
  doc.setFontSize(20);
  doc.setTextColor(33, 150, 243);
  doc.text("AirSense+ Sensor Report", 14, 20);
  
  // Add date
  doc.setFontSize(10);
  doc.setTextColor(100);
  doc.text(`Generated: ${new Date().toLocaleString()}`, 14, 28);
  
  // Add sensor data table
  const tableData = sensorData.map(sensor => [
    sensor.name,
    `${sensor.value} ${sensor.unit}`,
    sensor.status
  ]);
  
  autoTable(doc, {
    head: [['Sensor', 'Reading', 'Status']],
    body: tableData,
    startY: 35,
    theme: 'grid',
    headStyles: { fillColor: [33, 150, 243] },
    styles: { fontSize: 10 }
  });
  
  // Add footer
  const pageCount = doc.getNumberOfPages();
  doc.setFontSize(8);
  doc.setTextColor(150);
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.text(
      `Page ${i} of ${pageCount}`,
      doc.internal.pageSize.getWidth() / 2,
      doc.internal.pageSize.getHeight() - 10,
      { align: 'center' }
    );
  }
  
  // Save the PDF
  doc.save(`airsense-sensor-data-${Date.now()}.pdf`);
};

export const exportLocationDataToPDF = (locationData: LocationData[]) => {
  const doc = new jsPDF();
  
  // Add title
  doc.setFontSize(20);
  doc.setTextColor(33, 150, 243);
  doc.text("AirSense+ Location Report", 14, 20);
  
  // Add date
  doc.setFontSize(10);
  doc.setTextColor(100);
  doc.text(`Generated: ${new Date().toLocaleString()}`, 14, 28);
  
  // Add location data table
  const tableData = locationData.map(location => [
    location.name,
    `${location.latitude.toFixed(4)}`,
    `${location.longitude.toFixed(4)}`,
    location.pm25_level ? `${location.pm25_level}` : 'N/A',
    location.description || '-'
  ]);
  
  autoTable(doc, {
    head: [['Location', 'Latitude', 'Longitude', 'PM2.5', 'Description']],
    body: tableData,
    startY: 35,
    theme: 'grid',
    headStyles: { fillColor: [33, 150, 243] },
    styles: { fontSize: 9 },
    columnStyles: {
      4: { cellWidth: 50 }
    }
  });
  
  // Add footer
  const pageCount = doc.getNumberOfPages();
  doc.setFontSize(8);
  doc.setTextColor(150);
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.text(
      `Page ${i} of ${pageCount}`,
      doc.internal.pageSize.getWidth() / 2,
      doc.internal.pageSize.getHeight() - 10,
      { align: 'center' }
    );
  }
  
  // Save the PDF
  doc.save(`airsense-locations-${Date.now()}.pdf`);
};
