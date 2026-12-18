import { View,Text, StyleSheet, ImageBackground, ScrollView, FlatList, Pressable, Alert, ActivityIndicator } from "react-native"
import ClothingCard from "../components/ClothingCard";
import Sectiontitle from "../components/SectionTitle";
import CustomButton from "../components/CustomButton";
import { Ionicons } from "@expo/vector-icons";
import { MainTabsScreenProps } from "../utils/types/NavigationTypes";
import { useCallback, useState } from "react";
import { ThemeColors, useTheme } from "../contexts/ThemeContext";
import { i18n, useLanguage } from "../contexts/LanguageContext";
import { Clothing } from "../utils/types/Clothing";
import { supabase } from "../lib/supabase";
import { useFocusEffect } from "@react-navigation/native";

type Props = MainTabsScreenProps<"StoreScreen">;


export default function Store({ navigation }: Props){

    const [categoria, setCategoria] = useState("Todo");
    const [clothesList, setClothesList] = useState<Clothing[]>([]);
    const [loading, setLoading] = useState(true);
    const {colors} = useTheme();
    const styles = getStyles(colors);
    const { language, changeLanguage } = useLanguage();
    const [totalItems, setTotalItems] = useState(0);

    const getClothes = async () => {
        setLoading(true);
        const { data, error } = await supabase.from("clothing").select("*").eq("venta", true);

        if (error) {
            console.log("Error al obtener prendas:", error.message);
        } else {
            setClothesList(data as Clothing[]);
        }

        setLoading(false);
    };

    useFocusEffect(
        useCallback(() => {
            getClothes();
        }, [])
    );

    const getCartTotal = async () => {
        setLoading(true);
        const { data: { user }, error: userError} = 
            await supabase.auth.getUser();

        if (userError || !user) {
            setTotalItems(0);
            return;
        }

        const { data, error } = await supabase.from("cart").select("quantity").eq("user_id", user.id);

        if (error) {
            console.log("Error al obtener el carrito:", error);
            return;
        }

        const total = data.reduce(
            (sum, item) => sum + item.quantity,
            0
        );

        setTotalItems(total);
        setLoading(false);
    };

    const addToCart = async (clothing: Clothing) => {
        setLoading(true);
        const { data: { user }, error: userError} = 
            await supabase.auth.getUser();

        if (userError || !user) {
            Alert.alert("Error", "Debes iniciar sesión.");
            return;
        }

        const { data: existingItem, error: searchError } = await supabase.from("cart").select("*")
            .eq("user_id", user.id).eq("clothing_id", clothing.id).maybeSingle();

        if (searchError) {
            Alert.alert("Error", searchError.message);
            return;
        }

        let error;

        if (existingItem) {
            const { error: updateError } = await supabase.from("cart")
            .update({ quantity: existingItem.quantity + 1 }).eq("id", existingItem.id).eq("user_id", user.id);

            error = updateError;
        } else {
            const { error: insertError } = await supabase.from("cart").insert({
                user_id: user.id,
                clothing_id: clothing.id,
                quantity: 1,
            });

            error = insertError;
        }

        if (error) {
            Alert.alert("Error", error.message);
            return;
        }

        await getCartTotal();

        Alert.alert(
            i18n.t("productAdded"),
            `${clothing.name}${i18n.t("addedToCart")}`
        );

        setLoading(false);
    };
    
    const prendasFiltro = clothesList.filter((item) => {
        if (categoria === "Todo") {
            return true;
        }
        return item.category === categoria;
    });

    useFocusEffect(
        useCallback(() => {
            setLoading(true);
            getClothes();
            getCartTotal();
        }, [])
    );
    
    return(
        <ImageBackground
            source={colors.backgroundSecondary}
            style={styles.background}
            resizeMode="cover">
            <View style={styles.header}>
                <View style={styles.title}>
                    <Sectiontitle text={i18n.t("storeTitle")} tipo={"Titulo"} />
                    <View style={styles.cart}>
                        {loading ? (
                        <View style={styles.loadingContainer}>
                            <ActivityIndicator size="large" color={colors.secondary}/>
                        </View>
                        ) : (            
                        <Pressable onPress={() => navigation.navigate("CartScreen")}>
                            <Ionicons name="cart" size={30} color={colors.title}/>
                            {totalItems > 0 && (
                            <View style={styles.cartBadge}>
                                <Text style={styles.cartBadgeText}> {totalItems}</Text>
                            </View>
                            )}
                        </Pressable>
                        )}
                    </View>
                </View>
                    
                <Sectiontitle text={i18n.t("storeSubTitle")} tipo={"Subtitulo"} />
                <View style={styles.categorias} >
                    <CustomButton title={i18n.t("all")} onPressButton={() => setCategoria("Todo")} variant="tertiary" />
                    <CustomButton title={i18n.t("tops")} onPressButton={() => setCategoria("Top")} variant="tertiary" />
                    <CustomButton title={i18n.t("bottoms")} onPressButton={() => setCategoria("Bottom")} variant="tertiary" />
                    <CustomButton title={i18n.t("shoes")} onPressButton={() => setCategoria("Calzado")} variant="tertiary" />
                    <CustomButton title={i18n.t("dresses")} onPressButton={() => setCategoria("Vestido")} variant="tertiary" />
                    <CustomButton title={i18n.t("accessories")} onPressButton={() => setCategoria("Accesorio")} variant="tertiary" />
                </View>
            </View>
        {loading ? (
        <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={colors.secondary}/>
        </View>
        ) : ( 
            <>
            {prendasFiltro.length === 0 ? (
                <Text style={styles.empty}>{i18n.t("noavailable")}</Text>
            ) : (
        <FlatList
            data={prendasFiltro}
            numColumns={2}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.container}
            columnWrapperStyle={styles.row}
            renderItem={({ item }) => (
                <Pressable style={styles.cardContainer}
                onPress={() => navigation.navigate("ClothingDetailScreen", { id: item.id })}>
                    <ClothingCard
                        name={item.name}
                        categoria={item.category}
                        image={item.image}
                        venta={item.venta}
                        precio={item.precio}
                        onAddToCart={() => addToCart(item)}
                    />
                </Pressable>
            )}
            />
        )}
            </>
        )}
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

    title:{
        width: '100%',
        alignItems: 'center',
        justifyContent: 'center',      
    },

    cart:{
        position: 'absolute',
        right: 0,
    },

    header: {
        paddingTop: 60,
        paddingHorizontal: 20,
        marginBottom: 20,
        alignItems:'center'
    },

    row: {
        justifyContent: "space-between",
        marginBottom: 15,
    },

    categorias:{
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingTop: 20
    },
    cardContainer: {
        width: "48%",
    },
    cartBadge: {
        position: "absolute",
        right: -8,
        top: -6,
        backgroundColor: "#902f2f",
        borderRadius: 12,
        minWidth: 19,
        height: 19,
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 4,
    },

    cartBadgeText: {
        color: "white",
        fontSize: 11,
        fontWeight: "bold",
    },

    loadingContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        minHeight: 500,
    },
    empty: {
        marginTop: 40,
        color: colors.textSecondary,
        fontFamily: "CormorantGaramond_600SemiBold",
        fontSize: 20,
        textAlign: 'center',
        paddingBottom: 5
    },
});