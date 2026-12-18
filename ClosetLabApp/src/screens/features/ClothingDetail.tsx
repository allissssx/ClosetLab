import { View,Text, Image, StyleSheet, ImageBackground, ActivityIndicator, ScrollView, Alert } from "react-native"
import { MainTabsScreenProps, RootStackParamList, RootStackScreenProps } from "../../utils/types/NavigationTypes";
import { clothes } from "../../utils/prendas";
import Sectiontitle from "../../components/SectionTitle";
import { ThemeColors, useTheme } from "../../contexts/ThemeContext";
import { useCallback, useState } from "react";
import { Clothing } from "../../utils/types/Clothing";
import { supabase } from "../../lib/supabase";
import { useFocusEffect } from "@react-navigation/native";
import { i18n } from "../../contexts/LanguageContext";
import CustomButton from "../../components/CustomButton";

type Props = RootStackScreenProps<"ClothingDetailScreen">;


export default function ClothingDetail({ route }: Props){

    const { id } = route.params;
    const {colors} = useTheme();
    const styles = getStyles(colors);
    const [clothes, setClothes] = useState<Clothing | null>(null);
    const [loading, setLoading] = useState(true);

    const getClothing = async () => {
        setLoading(true);

        const { data, error } = await supabase.from("clothing").select("*").eq("id", id).single();

        if (error) {throw error}

        setClothes(data as Clothing);

        if (error) {
            console.log("Error al obtener la prenda:", error);
            setClothes(null);
        }
        
        setLoading(false); 
    };

    useFocusEffect(
        useCallback(() => {
            getClothing();
        }, [id])
    );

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
    
    
        Alert.alert(
            i18n.t("productAdded"),
            `${clothing.name}${i18n.t("addedToCart")}`
        );
    
        setLoading(false);
    }

    return (
        <ImageBackground
            source={colors.backgroundSecondary}
            style={styles.background}
            resizeMode="cover">
        {loading ? (
        <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={colors.secondary}/>
        </View>
        ) : (
        <>
        {clothes==null ? (
            <Text style={styles.empty}>{i18n.t("notFound")}</Text>
        ) : (
        <>
            <ScrollView style={styles.container} >
                <View style={styles.header}>
                    <Sectiontitle text={i18n.t("clothingInfo")} tipo={"Titulo"} />
                    <Image source={{ uri: clothes.image }} style={styles.image} />
                </View>

                <View style={styles.title}>
                    <Text style={styles.name}>{clothes.name}</Text>
                    <Text style={styles.category}>{clothes.category}</Text>
                </View>

                <View style={styles.price}>
                    <Text style={styles.priceTitle}>{i18n.t("price")}</Text>
                    <Text style={styles.text}>{clothes.precio != null? `L ${clothes.precio.toFixed(2)}`: i18n.t("notAvailable")}</Text>
                </View>

                <View style={styles.detalles}>
                    <Text style={styles.text}>{i18n.t("clothingDetails")}</Text>

                    <View style={styles.detalleFila}>
                        <Text style={styles.detalleTitle}>{i18n.t("size")}</Text>
                        <Text style={styles.detalleDesc}> {clothes.talla} </Text>
                    </View>

                    <View style={styles.separator} />

                    <View style={styles.detalleFila}>
                        <Text style={styles.detalleTitle}>{i18n.t("condition")}</Text>
                        <Text style={styles.detalleDesc}> {clothes.estado} </Text>
                    </View>

                    <View style={styles.separator} />

                    <View style={styles.detalleFila}>
                        <Text style={styles.detalleTitle}>{i18n.t("availableForSale")}</Text>
                        <Text style={styles.detalleDesc}>{clothes.venta ? i18n.t("yes") : i18n.t("no")}</Text>
                    </View>
                </View>

                <View style={styles.boton} >
                    <CustomButton title={i18n.t("addCart")} onPressButton={() => addToCart(clothes)} variant="primary"/>
                </View>
                
            </ScrollView>
        </>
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
    header: {
        paddingTop: 60,
        alignItems:'center'
    },
    image: {
        borderRadius: 8,
        width: "80%",
        height: 300,
        resizeMode: "cover",
    },
    title: {
        alignItems: "center",
        paddingHorizontal: 25,
        marginTop: 10,
        marginBottom: 20,
    },

    category: {
        fontFamily: "CormorantGaramond_400Regular",
        fontSize: 16,
        color: colors.textSecondary,
        letterSpacing: 3,
        textTransform: "uppercase",
    },

    name: {
        fontFamily: 'PirataOne_400Regular',
        fontSize: 50,
        color: colors.title,
        textAlign: "center",
        marginTop: 5,
    },
    price: {
        backgroundColor: colors.background,
        marginHorizontal: 10,
        padding: 20,
        borderRadius: 15,
        alignItems: "center",
        borderWidth: 1,
        borderColor: colors.secondary,
        marginBottom: 20,
    },

    priceTitle: {
        fontFamily: "CormorantGaramond_400Regular",
        fontSize: 15,
        color: colors.textSecondary,
    },

    text: {
        fontFamily: "CormorantGaramond_600SemiBold",
        fontSize: 25,
        color: colors.textSecondary,
        marginTop: 3,
    },
    loadingContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        minHeight: 500,
    },
    detalles: {
        backgroundColor: colors.background,
        marginHorizontal: 25,
        padding: 20,
        borderRadius: 15,
        borderWidth: 1,
        borderColor: colors.secondary,
    },

    detalleFila: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingVertical: 15,
        gap: 10,
    },

    detalleTitle: {
        fontFamily: "CormorantGaramond_400Regular",
        fontSize: 17,
        color: colors.textSecondary,
        textAlign: "left"
    },

    detalleDesc: {
        fontFamily: "CormorantGaramond_600SemiBold",
        fontSize: 17,
        color: colors.textSecondary,
        textAlign: "right",
    },

    separator: {
        height: 1,
        backgroundColor: colors.secondary,
    },
    empty: {
        color: colors.textSecondary,
        fontFamily: "CormorantGaramond_600SemiBold",
        fontSize: 20,
        textAlign: "center",
    },

    boton:{
        alignItems: 'center',
        marginBottom: 40,
        paddingBottom: 30
    },
});