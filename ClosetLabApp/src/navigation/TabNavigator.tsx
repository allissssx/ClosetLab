import Home from '../screens/Home';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Profile from '../screens/Profile';
import Closet from '../screens/Closet';
import Outfit from '../screens/Outfit';
import Store from '../screens/Store';
import { Ionicons } from '@expo/vector-icons';
import { TabsParamList } from '../utils/types/NavigationTypes';
import { useTheme } from '../contexts/ThemeContext';
import { i18n, useLanguage } from '../contexts/LanguageContext';



const Tab = createBottomTabNavigator<TabsParamList>();

export default function TabNavigator({ route }: any) {
    const { email } = route.params;
    const {colors} = useTheme();
    const { language, changeLanguage } = useLanguage();

    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false,
                tabBarActiveTintColor: colors.primary,
                tabBarInactiveTintColor: colors.secondary,
                tabBarStyle: {
                backgroundColor: colors.background,
                borderTopColor: colors.background,
                height: 70,
                paddingTop: 10
                },
            }}
        >

            <Tab.Screen name="HomeScreen" component={Home} 
                options={{ title: i18n.t("home"),
                    tabBarIcon: ({ color, size, focused }) => (
                        <Ionicons
                        name={focused ? "home" : "home-outline"}
                        size={size}
                        color={color}
                        />
                    ),
                }}/>

            <Tab.Screen name="ClosetScreen" component={Closet} 
                options={{ title: i18n.t("closet"),
                    tabBarIcon: ({ color, size, focused }) => (
                        <Ionicons
                        name={focused ? "shirt" : "shirt-outline"}
                        size={size}
                        color={color}
                        />
                    ),
                }}/>

            <Tab.Screen name="OutfitScreen" component={Outfit}
                options={{ title: i18n.t("outfit"),
                    tabBarIcon: ({ color, size, focused }) => (
                        <Ionicons
                        name={focused ? "sparkles" : "sparkles-outline"}
                        size={size}
                        color={color}
                        />
                    ),
                }}/>

            <Tab.Screen name="StoreScreen" component={Store}
                options={{ title: i18n.t("store"),
                    tabBarIcon: ({ color, size, focused }) => (
                        <Ionicons
                        name={focused ? "storefront" : "storefront-outline"}
                        size={size}
                        color={color}
                        />
                    ),
                }}/>

            <Tab.Screen name="ProfileScreen" component={Profile} initialParams={{ email: email }}
                options={{ title: i18n.t("profile"),
                    tabBarIcon: ({ color, size, focused }) => (
                        <Ionicons
                        name={focused ? "person" : "person-outline"}
                        size={size}
                        color={color}
                        />
                    ),
                }}/>
                
        </Tab.Navigator>
    );
}