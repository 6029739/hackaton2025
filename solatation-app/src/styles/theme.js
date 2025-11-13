// Complete Design System for Solatation App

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

export const spacing = {
  xs: '4px',
  sm: '8px',
  md: '16px',
  lg: '24px',
  xl: '32px',
  xxl: '48px'
};

export const borderRadius = {
  sm: '8px',
  md: '12px',
  lg: '16px',
  xl: '24px',
  full: '9999px'
};

export const shadows = {
  card: '0 2px 8px rgba(0, 0, 0, 0.08)',
  button: '0 4px 12px rgba(0, 0, 0, 0.12)',
  header: '0 1px 3px rgba(0, 0, 0, 0.06)'
};

// Export complete theme object
const theme = {
  colors,
  typography,
  spacing,
  borderRadius,
  shadows
};

export default theme;
