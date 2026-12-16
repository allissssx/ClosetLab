import {createNativeStackNavigator} from '@react-navigation/native-stack';
import Login from '../screens/Login';
import Register from '../screens/Register';
import ClothingDetail from '../screens/features/ClothingDetail';
import { RootStackParamList } from '../utils/types/NavigationTypes';
import TabNavigator from './TabNavigator';
import AddClothing from '../screens/features/AddClothing';
import Cart from '../screens/features/Cart';
import SavedOutfits from '../screens/features/SavedOutfits';
import { useAuth } from '../contexts/AuthContext';
import { ActivityIndicator, View } from 'react-native';
import EditClothing from '../screens/features/EditClothing';


const Stack = createNativeStackNavigator<RootStackParamList>();

export default function StackNavigator(){
    const { user, loading } = useAuth();

    if (loading) {
        return (
            <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
                <ActivityIndicator size="large" />
            </View>
        );
    }

    return(
        <Stack.Navigator>
            {!user ? (
                <>
                    <Stack.Screen 
                        name="LoginScreen"
                        component={Login}
                        options={{headerShown: false}}
                    />
                    <Stack.Screen
                        name="RegisterScreen"
                        component={Register}
                        options={{headerShown: false}}
                    />
                </>
            ) : (
                <>
                    <Stack.Screen
                        name="TabScreen"
                        component={TabNavigator}
                        options={{headerShown: false}}
                    />

                    <Stack.Screen
                        name="ClothingDetailScreen"
                        component={ClothingDetail}
                        options={{headerShown: false}}
                    />

                    <Stack.Screen
                        name="AddClothingScreen"
                        component={AddClothing}
                        options={{headerShown: false}}
                    />

                    <Stack.Screen
                        name="CartScreen"
                        component={Cart}
                        options={{headerShown: false}}
                    />

                    <Stack.Screen
                        name="SavedOutfitsScreen"
                        component={SavedOutfits}
                        options={{headerShown: false}}
                    />

                    <Stack.Screen
                        name="EditClothingScreen"
                        component={EditClothing}
                        options={{headerShown: false}}
                    />
                </>
            )}
        </Stack.Navigator>
    );
}