import { MD3LightTheme as DefaultTheme } from 'react-native-paper';

export const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#2E7D32', // Leaf Green
    secondary: '#81C784', // Light Green
    tertiary: '#1B5E20', // Dark Green
    background: '#F1F8E9', // Very light green bg
    surface: '#FFFFFF',
    error: '#B00020',
    onPrimary: '#FFFFFF',
    onSurface: '#1B1B1B',
  },
  roundness: 12,
};
