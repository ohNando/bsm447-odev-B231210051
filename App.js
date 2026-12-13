import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { RootStack } from './src/navigation';

// Uygulamanın giriş noktası:
// SafeAreaProvider → çentik / alt çubuk boşluklarını alt bileşenlere verir,
// NavigationContainer → React Navigation'ın durumunu tutar,
// RootStack → sekmeler (Liste, Kaydedilenler) + üstte açılan Detay ekranı.
export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <RootStack />
      </NavigationContainer>
      <StatusBar style="dark" />
    </SafeAreaProvider>
  );
}
