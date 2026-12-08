import { View,Text, StyleSheet, ImageBackground, ScrollView, FlatList, Pressable } from "react-native"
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

type Props = MainTabsScreenProps<"StoreScreen">;


export default function Store({ navigation }: Props){

    const [categoria, setCategoria] = useState("Todo");
    const {colors} = useTheme();
    const styles = getStyles(colors);
    const { language, changeLanguage } = useLanguage();
    const { clothesList } = useClothes();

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
                    <Ionicons name={"cart"} size={30} color={colors.title} style={styles.cart} />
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
});