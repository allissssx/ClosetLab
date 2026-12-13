import { ImageBackground, View, StyleSheet, Image, Text, FlatList, ScrollView, Pressable, Alert, ActivityIndicator } from "react-native";
import { RootStackScreenProps } from "../../utils/types/NavigationTypes";
import Sectiontitle from "../../components/SectionTitle";
import { ThemeColors, useTheme } from "../../contexts/ThemeContext";
import { useCart } from "../../contexts/CartContext";
import CustomButton from "../../components/CustomButton";
import { i18n, useLanguage } from "../../contexts/LanguageContext";
import { Clothing } from "../../utils/types/Clothing";
import { CartType } from "../../utils/types/Cart";
import { useCallback, useState } from "react";
import { supabase } from "../../lib/supabase";
import { useFocusEffect } from "@react-navigation/native";

type CartItemWithClothing = {
    cart: CartType;
    clothing: Clothing;
};

type Props = RootStackScreenProps<"CartScreen">;

export default function Cart(){
    const {colors} = useTheme();
    const styles = getStyles(colors);
    const { language, changeLanguage } = useLanguage();
    const [cartItems, setCartItems] = useState<CartItemWithClothing[]>([]);
    const [loading, setLoading] = useState(true);

    const totalPrice = cartItems.reduce(
        (total, item) =>
            total + (item.clothing.precio ?? 0) * item.cart.quantity,
        0
    );

    const getCart = async () => {
        try {
            const { data: { user }, error: userError, } = 
                await supabase.auth.getUser();

            if (userError || !user) { setCartItems([]);
                return;
            }

            const { data: cart, error: cartError } = await supabase.from("cart").select("*").eq("user_id", user.id);

            if (cartError) {throw cartError}

            if (!cart || cart.length === 0) {
                setCartItems([]);
                return;
            }

            const clothingIds = cart.map((item) => item.clothing_id);

            const { data: clothes, error: clothesError } = await supabase
            .from("clothing").select("*").in("id", clothingIds);

            if (clothesError) {
                throw clothesError;
            }

            const cartWithClothes = cart.map((cartItem) => {
                const clothing = (clothes ?? []).find(
                    (item) => item.id === cartItem.clothing_id
                );

                if (!clothing) {
                    return null;
                }

                return {
                    cart: cartItem as CartType,
                    clothing: clothing as Clothing,
                };
            }).filter(
                (item): item is CartItemWithClothing => item !== null
            );

            setCartItems(cartWithClothes);

        } catch (error) {
            console.log("Error al obtener carrito:", error);
            setCartItems([]);
        }
            
        setLoading(false);
        
    };

    useFocusEffect(
        useCallback(() => {
            setLoading(true);
            getCart();
        }, [])
    );

    const addToCart = async (clothingId: string) => {
        const item = cartItems.find(
            (item) => item.clothing.id === clothingId
        );

        if (!item) return;

        const { error } = await supabase.from("cart").update({
            quantity: item.cart.quantity + 1,
            }).eq("id", item.cart.id);

        if (error) {
            Alert.alert("Error", error.message);
            return;
        }

        await getCart();
    };

    const decreaseQuantity = async (clothingId: string) => {
        const item = cartItems.find(
            (item) => item.clothing.id === clothingId
        );

        if (!item) return;

        if (item.cart.quantity === 1) {
            await removeFromCart(clothingId);
            return;
        }

        const { error } = await supabase.from("cart").update({
            quantity: item.cart.quantity - 1,
            }).eq("id", item.cart.id);

        if (error) {
            Alert.alert("Error", error.message);
            return;
        }

        await getCart();
    };

    const removeFromCart = async (clothingId: string) => {
        const item = cartItems.find(
            (item) => item.clothing.id === clothingId
        );

        if (!item) return;

        const { error } = await supabase.from("cart").delete().eq("id", item.cart.id);

        if (error) {
            Alert.alert("Error", error.message);
            return;
        }

        await getCart();
    };


    return (
        <ImageBackground
            source={colors.backgroundSecondary}
            style={styles.background}
            resizeMode="cover">

            <View style={styles.header} >
                <Sectiontitle text={i18n.t("cart")} tipo={"Titulo"} />
            </View>
            {loading ? (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color={colors.secondary}/>
            </View>
            ) : (
            <>
            {cartItems.length === 0 ? (
                <Text style={styles.empty}>{i18n.t("emptyCart")}</Text>
            ) : (
                <ScrollView style= {styles.container}>
                    {cartItems.map((item) => (
                    <View key={item.cart.id} style={styles.product}>
                        <Image source={{uri: item.clothing.image}} style={styles.image}/>

                        <View style={styles.info}>
                            <Text style={styles.text}> {item.clothing.name} </Text>

                            <Text style={styles.text}> L {(item.clothing.precio ?? 0).toFixed(2)} </Text>

                            <View style={styles.quantity}>
                                <Pressable onPress={() => decreaseQuantity(item.clothing.id)} >
                                    <Text style={styles.quantityText}> - </Text>
                                </Pressable>

                                <Text style={styles.text}> {item.cart.quantity} </Text>

                                <Pressable onPress={() => addToCart(item.clothing.id)} >
                                    <Text style={styles.quantityText}> + </Text>
                                </Pressable>
                            </View>

                            <CustomButton title="Quitar"
                                onPressButton={() => removeFromCart(item.clothing.id) }
                                variant="tertiary"/>
                        </View>
                    </View>
                ))}
                </ScrollView>
            )}
            </>
            )}
            <View style={styles.footer}>
                    <Text style={styles.total}>
                        Total: L {totalPrice.toFixed(2)}
                    </Text>
                </View>
            
            
        </ImageBackground>
    );
}    

const getStyles = (colors: ThemeColors) => 
    StyleSheet.create({  
    background: {
        flex: 1,
        width: '100%',
        height: '100%',
    },
    container:{
        paddingHorizontal: 20,
        paddingVertical: 15,
    },
    header: {
        paddingTop: 60,
        paddingHorizontal: 20,
        marginBottom: 20,
        alignItems:'center'
    },
    empty: {
        marginTop: 40,
        color: colors.textSecondary,
        fontFamily: "CormorantGaramond_600SemiBold",
        fontSize: 20,
        textAlign: 'center',
        paddingBottom: 5
    },
    product: {
        flexDirection: "row",
        backgroundColor: colors.background,
        padding: 10,
        marginBottom: 15,
        borderRadius: 10,
        borderWidth: 2,
        borderColor: colors.secondary
    },
    image: {
        width: 100,
        height: 130,
        borderRadius: 8,
    },
    info: {
        flex: 1,
        marginLeft: 15,
        justifyContent: "space-around",
    },
    text: {
        color: colors.textSecondary,
        fontFamily: "CormorantGaramond_600SemiBold",
        fontSize: 18,
    },
    
    quantity: {
        flexDirection: "row",
        alignItems: "center",
        gap: 15,
        
    },
    quantityText: {
        color: colors.textSecondary,
        fontFamily: "CormorantGaramond_600SemiBold",
        fontSize: 25,
    },
    footer: {
        paddingVertical: 20,
        borderTopWidth: 1,
        borderTopColor: colors.secondary,
        marginTop: 'auto',
    },
    total: {
        color: colors.textSecondary,
        fontFamily: "CormorantGaramond_600SemiBold",
        fontSize: 20,
        textAlign: "right",
        paddingRight: 20,
        marginBottom: 20
    },
    loadingContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        minHeight: 500,
    }
    
});