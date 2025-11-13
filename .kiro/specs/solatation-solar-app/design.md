# Design Document - Solatation Solar Monitoring App

## Overview

Solatation is een mobiele applicatie gebouwd als een visuele UI mockup die er precies uitziet als een professionele solar monitoring app. De app hoeft niet functioneel te zijn - het doel is om de exacte look and feel te repliceren van de referentie screenshots. We bouwen dit als een web-based mobile app met React/React Native styling die de UI perfect nabootst.

### Technology Stack

- **Frontend Framework**: React (web) of React Native (native mobile)
- **Styling**: CSS-in-JS (styled-components) of Tailwind CSS voor pixel-perfect styling
- **Charts**: Recharts of Chart.js voor de grafieken
- **Icons**: React Icons of custom SVG icons
- **3D Images**: Static PNG/JPG afbeeldingen van zonnepanelen en huizen
- **Mock Data**: Hardcoded JSON data voor alle statistieken

## Architecture

### Application Structure

```
solatation-app/
├── src/
│   ├── screens/
│   │   ├── OnboardingScreen.jsx
│   │   ├── HomeScreen.jsx
│   │   ├── AnalyticsScreen.jsx
│   │   ├── PanelsScreen.jsx (placeholder)
│   │   ├── StatisticScreen.jsx (placeholder)
│   │   └── SettingsScreen.jsx (placeholder)
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── BottomNavigation.jsx
│   │   ├── SolarPanelCard.jsx
│   │   ├── StatCard.jsx
│   │   ├── EnergyChart.jsx
│   │   ├── LineChart.jsx
│   │   └── StatusBadge.jsx
│   ├── assets/
│   │   ├── images/
│   │   │   ├── house-solar.png
│   │   │   ├── solar-panel-3d.png
│   │   │   └── profile-photo.jpg
│   │   └── icons/
│   ├── styles/
│   │   ├── theme.js
│   │   └── globalStyles.js
│   ├── data/
│   │   └── mockData.js
│   └── App.jsx
└── package.json
```

### Navigation Flow

```mermaid
graph LR
    A[Onboarding] --> B[Home Dashboard]
    B --> C[Analytics Detail]
    B --> D[Panels]
    B --> E[Statistics]
    B --> F[Settings]
    C --> B
```

## Components and Interfaces

### 1. OnboardingScreen Component

**Purpose**: Eerste scherm dat gebruikers zien met visuele introductie

**Visual Elements**:
- Status bar (9:41, signal, wifi, battery)
- Solatation logo met icoon (top left)
- Grote heading: "Handle the energy you produce"
- Subtitle: "Enjoy independent electricity and monitor your solar panel performance in real-time"
- 3D hero image van huis met zonnepanelen (centered, large)
- Pagination dots onderaan (3 dots, eerste actief)
- Next button (cirkel met pijl rechts, bottom right)

**Styling**:
```javascript
{
  backgroundColor: '#FFFFFF',
  padding: '20px',
  heading: {
    fontSize: '48px',
    fontWeight: '700',
    lineHeight: '1.1',
    color: '#000000'
  },
  subtitle: {
    fontSize: '16px',
    color: '#999999',
    marginTop: '16px'
  }
}
```

### 2. HomeScreen Component

**Purpose**: Hoofddashboard met energieoverzicht

**Layout Structure**:
```
┌─────────────────────────────────┐
│ Header (Welcome + Profile)      │
├─────────────────────────────────┤
│ Solar Panel Card                │
│  ├─ 89% Battery                 │
│  ├─ 3D Panel Image              │
│  └─ Stats (Today/Month/All)     │
├─────────────────────────────────┤
│ Electricity Consumed            │
│  ├─ Week Dropdown               │
│  └─ Bar Chart (7 days)          │
├─────────────────────────────────┤
│ Energy Distribution             │
│  (Produce/Exported/Battery)     │
├─────────────────────────────────┤
│ Bottom Navigation               │
└─────────────────────────────────┘
```

**Sub-components**:

**Header**:
- "Welcome back," (light gray)
- User name "Craig Calzoni" (bold, large)
- Bell icon (notifications)
- Profile photo (circular, top right)

**Solar Panel Card**:
- White card met shadow
- "Solar panel" title
- "Total generation" subtitle
- Battery indicator: groene badge met "89% Battery"
- 3D solar panel image (right side)
- Three stat columns:
  - 725 kWh (Today)
  - 523 kWh (This month)
  - 642 kWh (All time)

**Electricity Consumed Section**:
- Lightning bolt icon (yellow circle)
- "472 kWh" large number
- "Electricity consumed" subtitle
- "Week" dropdown
- Bar chart met 7 dagen (Mon-Sun)
- Dual bars: blauw (productie) en paars (verbruik)

**Energy Distribution**:
- Three columns:
  - 492 kWh (Produce)
  - 183 kWh (Exported)
  - 72 kWh (Used in battery)

### 3. AnalyticsScreen Component

**Purpose**: Gedetailleerde analyse van specifiek zonnepaneel

**Layout Structure**:
```
┌─────────────────────────────────┐
│ Header (Back + Title + Menu)    │
├─────────────────────────────────┤
│ Panel Info                      │
│  ├─ Solar panel                 │
│  ├─ Panel LinCore               │
│  └─ Active status (green)       │
├─────────────────────────────────┤
│ 3D Panel Image (centered)       │
├─────────────────────────────────┤
│ Metrics Grid (2x3)              │
│  ├─ Battery capacity            │
│  ├─ Charging time               │
│  ├─ Total charging              │
│  ├─ To home                     │
│  ├─ To powerwall                │
│  └─ To grid                     │
├─────────────────────────────────┤
│ Total Energy Production         │
│  ├─ 729,80 kWh                  │
│  ├─ Week Dropdown               │
│  └─ Line Chart                  │
└─────────────────────────────────┘
```

**Metrics Grid**:
- 6 metrics in 2 rows, 3 columns
- Each metric:
  - Large number (bold)
  - Small label (gray)
  - Light background
  - Rounded corners

**Line Chart**:
- Blue gradient fill
- Smooth curve
- Y-axis labels (150 kWh, 300 kWh, 450 kWh)
- Dashed vertical line voor huidige dag
- Grid lines (subtle)

### 4. BottomNavigation Component

**Purpose**: Navigatie tussen hoofdsecties

**Tabs**:
1. Home (house icon) - actief: zwart, inactief: grijs
2. Panels (layers icon)
3. Statistic (circular chart icon)
4. Settings (gear icon)

**Styling**:
- White background
- Top border (subtle)
- Icons: 24x24px
- Labels: 12px
- Active state: zwart + bold
- Inactive state: grijs (#999999)

## Data Models

### Mock Data Structure

```javascript
// mockData.js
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
```

## Design System

### Color Palette

```javascript
export const colors = {
  // Primary
  background: '#FFFFFF',
  text: {
    primary: '#000000',
    secondary: '#666666',
    tertiary: '#999999'
  },
  
  // Accent Colors
  green: '#2DD4BF', // Active status, battery
  blue: '#60A5FA', // Production bars, line chart
  purple: '#A78BFA', // Consumption bars
  yellow: '#FCD34D', // Lightning icon
  
  // UI Elements
  cardBackground: '#FFFFFF',
  cardShadow: 'rgba(0, 0, 0, 0.08)',
  border: '#F3F4F6',
  
  // Status
  active: '#10B981',
  inactive: '#E5E7EB'
};
```

### Typography

```javascript
export const typography = {
  // Headings
  h1: {
    fontSize: '48px',
    fontWeight: '700',
    lineHeight: '1.1'
  },
  h2: {
    fontSize: '32px',
    fontWeight: '700',
    lineHeight: '1.2'
  },
  h3: {
    fontSize: '24px',
    fontWeight: '600',
    lineHeight: '1.3'
  },
  
  // Body
  body: {
    fontSize: '16px',
    fontWeight: '400',
    lineHeight: '1.5'
  },
  bodySmall: {
    fontSize: '14px',
    fontWeight: '400',
    lineHeight: '1.4'
  },
  
  // Stats
  statLarge: {
    fontSize: '36px',
    fontWeight: '700',
    lineHeight: '1'
  },
  statMedium: {
    fontSize: '24px',
    fontWeight: '600',
    lineHeight: '1'
  },
  statLabel: {
    fontSize: '12px',
    fontWeight: '400',
    color: '#999999'
  }
};
```

### Spacing System

```javascript
export const spacing = {
  xs: '4px',
  sm: '8px',
  md: '16px',
  lg: '24px',
  xl: '32px',
  xxl: '48px'
};
```

### Border Radius

```javascript
export const borderRadius = {
  sm: '8px',
  md: '12px',
  lg: '16px',
  xl: '24px',
  full: '9999px'
};
```

### Shadows

```javascript
export const shadows = {
  card: '0 2px 8px rgba(0, 0, 0, 0.08)',
  button: '0 4px 12px rgba(0, 0, 0, 0.12)',
  header: '0 1px 3px rgba(0, 0, 0, 0.06)'
};
```

## Error Handling

Aangezien dit een statische UI mockup is zonder backend:
- Geen error handling nodig voor API calls
- Geen loading states nodig
- Alle data is hardcoded en altijd beschikbaar

## Testing Strategy

### Visual Testing

1. **Pixel-perfect vergelijking**:
   - Screenshot van gebouwde app naast referentie screenshots
   - Vergelijk layout, spacing, colors, typography
   - Check responsive behavior op verschillende schermgroottes

2. **Component Testing**:
   - Render elke component in isolatie
   - Verify dat alle visual elements aanwezig zijn
   - Check dat styling correct is toegepast

3. **Navigation Testing**:
   - Verify dat bottom navigation werkt
   - Check dat scherm transitions smooth zijn
   - Verify dat back button werkt op Analytics scherm

### Checklist

- [ ] Onboarding scherm ziet er identiek uit aan referentie
- [ ] Home dashboard heeft alle elementen op de juiste plek
- [ ] Analytics scherm toont alle metrics correct
- [ ] Charts renderen correct met mock data
- [ ] Bottom navigation werkt en toont active state
- [ ] Colors matchen exact met referentie
- [ ] Typography (sizes, weights) is correct
- [ ] Spacing en padding zijn consistent
- [ ] 3D images zijn geplaatst en geschaald
- [ ] Icons zijn correct en goed uitgelijnd
- [ ] Status bar ziet er realistisch uit
- [ ] Shadows en borders zijn subtiel en correct

## Implementation Notes

### Prioriteit

1. **Hoge prioriteit** (moet perfect zijn):
   - OnboardingScreen
   - HomeScreen
   - AnalyticsScreen
   - BottomNavigation
   - Visual styling (colors, typography, spacing)

2. **Lage prioriteit** (placeholders OK):
   - PanelsScreen
   - StatisticScreen
   - SettingsScreen
   - Notificaties functionaliteit
   - Profile editing

### Assets Needed

- 3D house with solar panels image (high quality PNG)
- 3D solar panel image (high quality PNG)
- Profile photo placeholder
- App icon/logo
- Navigation icons (home, panels, statistic, settings)
- Lightning bolt icon
- Bell icon
- Back arrow icon
- Menu dots icon

### Responsive Considerations

- Design is voor mobile (iPhone formaat)
- Target resolution: 390x844 (iPhone 14 Pro)
- Gebruik viewport units waar mogelijk
- Zorg dat content niet buiten scherm valt
- Test op verschillende mobile resolutions

