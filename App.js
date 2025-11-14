import React, { useEffect } from "react"
import { View, Text, ActivityIndicator } from 'react-native'
import { NavigationContainer } from '@react-navigation/native'
import Router from './src/routes/Router'
import AuthProvider from "./src/contexts/auth";
import { Provider as PaperProvider } from 'react-native-paper'
import * as SplashScreen from 'expo-splash-screen'
import { useFonts } from 'expo-font';

SplashScreen.preventAutoHideAsync()

function App() {

  const [fontsLoaded] = useFonts({
    'poppins': require('./assets/fonts/Poppins-Regular.otf'),
    'poppinsLight': require('./assets/fonts/Poppins-Light.otf'),
    'poppinsThin': require('./assets/fonts/Poppins-Thin.otf'),
    'poppinsMedium': require('./assets/fonts/Poppins-Medium.otf'),
    'poppinsBold': require('./assets/fonts/Poppins-Bold.otf'),
  });

  useEffect(() => {
    const getFont = async () => {
      const data = await closeSplash()
    }
    getFont()
      .catch(console.error);
  }, [])

  const closeSplash = async () => {
    await SplashScreen.hideAsync()
  }

  if (!fontsLoaded) {
    return null;
  }

  return (
    <NavigationContainer>
      <AuthProvider>
        <PaperProvider>
          <Router />
        </PaperProvider>
      </AuthProvider>
    </NavigationContainer>
  )
}

export default App

