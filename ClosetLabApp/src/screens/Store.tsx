import { View,Text, StyleSheet, ImageBackground, ScrollView, FlatList, Pressable, Alert } from "react-native"
import ClothingCard from "../components/ClothingCard";
import Sectiontitle from "../components/SectionTitle";
import { clothes } from "../utils/prendas";
import CustomButton from "../components/CustomButton";
import { Ionicons } from "@expo/vector-icons";
import { MainTabsScreenProps } from "../utils/types/NavigationTypes";
import { useState } from "react";
import { ThemeColors, useTheme } from "../contexts/ThemeContext";
import { i18n, useLanguage } from "../contexts/LanguageContext";
import { useClothes } from "../contexts/ClothesContext";
import { useCart } from "../contexts/CartContext";

type Props = MainTabsScreenProps<"StoreScreen">;


export default function Store({ navigation }: Props){

    const [categoria, setCategoria] = useState("Todo");
    const {colors} = useTheme();
    const styles = getStyles(colors);
    const { language, changeLanguage } = useLanguage();
    const { clothesList } = useClothes();
    const { addToCart, totalItems } = useCart();

    const prendaVenta = clothesList.filter(
        (item) => item.venta === true
    );
    
    const prendasFiltro = prendaVenta.filter((item) => {
        if (categoria === "Todo") {
            return true;
        }
        return item.category === categoria;
    });
    
    return(
        <ImageBackground
            source={colors.backgroundSecondary}
            style={styles.background}
            resizeMode="cover">
            <View style={styles.header}>
                <View style={styles.title}>
                    <Sectiontitle text={i18n.t("storeTitle")} tipo={"Titulo"} />
                    <View style={styles.cart}>
                        <Pressable onPress={() => navigation.navigate("CartScreen")}>
                            <Ionicons name="cart" size={30} color={colors.title}/>
                            {totalItems > 0 && (
                            <View style={styles.cartBadge}>
                                <Text style={styles.cartBadgeText}> {totalItems}</Text>
                            </View>
                            )}
                        </Pressable>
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
                        onAddToCart={() => {addToCart(item);
                            Alert.alert(
                            i18n.t("productAdded"),
                            `${item.name}` + i18n.t("addedToCart")
                            );
                        }}
                    />
                </Pressable>
            )}
            />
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
});