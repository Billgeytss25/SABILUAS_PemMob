import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { PaperProvider } from 'react-native-paper';
import { theme } from './src/utils/theme';

// Screens
import HomeScreen from './src/screens/HomeScreen';
import CameraScreen from './src/screens/CameraScreen';
import ResultScreen from './src/screens/ResultScreen';
import HistoryScreen from './src/screens/HistoryScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <PaperProvider theme={theme}>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Home"
          screenOptions={{
            headerStyle: {
              backgroundColor: theme.colors.primary,
            },
            headerTintColor: '#fff',
            headerTitleStyle: {
              fontWeight: 'bold',
            },
          }}
        >
          <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'EcoScan AI', headerShown: false }} />
          <Stack.Screen name="Camera" component={CameraScreen} options={{ title: 'Scan Sampah' }} />
          <Stack.Screen name="Result" component={ResultScreen} options={{ title: 'Hasil Analisis' }} />
          <Stack.Screen name="History" component={HistoryScreen} options={{ title: 'Riwayat & Peta' }} />
        </Stack.Navigator>
      </NavigationContainer>
    </PaperProvider>
  );
}
