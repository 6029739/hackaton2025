// Mock data for Solatation Solar Monitoring App

export const userData = {
  name: "Craig Calzoni",
  profilePhoto: "/assets/profile.jpg"
};

export const solarPanelData = {
  name: "Solar panel",
  model: "Panel LinCore",
  status: "active",
  battery: {
    percentage: 89,
    capacity: 2000 // kWh
  },
  stats: {
    today: 725,
    thisMonth: 523,
    allTime: 642
  },
  metrics: {
    batteryCapacity: 2000,
    chargingTime: { hours: 4, minutes: 32 },
    totalCharging: 112.9,
    toHome: 23,
    toPowerwall: 14,
    toGrid: 16
  },
  totalProduction: 729.80
};

export const energyConsumption = {
  total: 472,
  period: "week",
  dailyData: [
    { day: "Mon", production: 120, consumption: 80 },
    { day: "Tue", production: 180, consumption: 90 },
    { day: "Wed", production: 140, consumption: 70 },
    { day: "Thu", production: 200, consumption: 110 },
    { day: "Fri", production: 160, consumption: 85 },
    { day: "Sat", production: 190, consumption: 95 },
    { day: "Sun", production: 170, consumption: 88 }
  ]
};

export const energyDistribution = {
  produce: 492,
  exported: 183,
  usedInBattery: 72
};

export const weeklyProduction = [
  { value: 320 },
  { value: 280 },
  { value: 350 },
  { value: 310 },
  { value: 380 },
  { value: 340 },
  { value: 360 }
];
