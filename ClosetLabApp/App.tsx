import { NavigationContainer } from '@react-navigation/native';
import StackNavigator from './src/navigation/StackNavigator';
import { useFonts } from "expo-font";
import { PirataOne_400Regular } from "@expo-google-fonts/pirata-one";
import { CormorantGaramond_400Regular, CormorantGaramond_600SemiBold, } from "@expo-google-fonts/cormorant-garamond";
import { AuthProvider } from './src/contexts/AuthContext';
import { ThemeProvider, useTheme } from './src/contexts/ThemeContext';
import { StatusBar } from 'react-native';
import { LanguageProvider } from './src/contexts/LanguageContext';
import { ClothesProvider } from './src/contexts/ClothesContext';
import { CartProvider } from './src/contexts/CartContext';
import { OutfitsProvider } from './src/contexts/OutfitContext';

function AppNavigation(){
  const [fontsLoaded] = useFonts({
    PirataOne_400Regular,
    CormorantGaramond_400Regular,
    CormorantGaramond_600SemiBold,
  });

  const {isDark} = useTheme();

  if (!fontsLoaded) {
    return null;
  }

  return (
    <>
      <StatusBar animated={true} barStyle={isDark ? "light-content" : "dark-content"} />
        <NavigationContainer>
          <StackNavigator />
        </NavigationContainer>
      
    </>
  );
}

export default function App() {
    
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AuthProvider>
          <ClothesProvider>
            <CartProvider>
              <OutfitsProvider>
                <AppNavigation />
              </OutfitsProvider>
            </CartProvider>
          </ClothesProvider>
        </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
    
  );
}