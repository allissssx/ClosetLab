import { View,Text, StyleSheet, ImageBackground, ScrollView, FlatList, Pressable, ActivityIndicator } from "react-native"
import ClothingCard from "../components/ClothingCard";
import Sectiontitle from "../components/SectionTitle";
import { clothes } from "../utils/prendas";
import CustomButton from "../components/CustomButton";
import { MainTabsScreenProps } from "../utils/types/NavigationTypes";
import { useCallback, useState } from "react";
import AddClothing from "./features/AddClothing";
import { ThemeColors, useTheme } from "../contexts/ThemeContext";
import { i18n, useLanguage } from "../contexts/LanguageContext";
import { useClothes } from "../contexts/ClothesContext";
import { Clothing } from "../utils/types/Clothing";
import { supabase } from "../lib/supabase";
import { useFocusEffect } from "@react-navigation/native";

type Props = MainTabsScreenProps<"ClosetScreen">;

export default function Closet({ navigation }: Props){
    const [categoria, setCategoria] = useState("Todo");

    const {colors} = useTheme();
    const styles = getStyles(colors);
    const { language, changeLanguage } = useLanguage();
    const [clothesList, setClothesList] = useState<Clothing[]>([]);
    const [loading, setLoading] = useState(true);

    const getClothes = async () => {
        setLoading(true);
        const { data: { user }, error: userError } =
            await supabase.auth.getUser();

        if (userError || !user) {
            console.log("Error al obtener usuario:", userError?.message);
            return;
        }

        const { data, error } = await supabase.from("clothing").select("*").eq("user_id", user.id);

        if (error) {
            console.log("Error al obtener clothing:", error.message);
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

    const prendasFiltro = clothesList.filter((item) => {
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
                    <Sectiontitle text={i18n.t("closetTitle")} tipo={"Titulo"} />
                    <CustomButton title={i18n.t("addClothing")} 
                    onPressButton={() => navigation.navigate("AddClothingScreen")} variant="secondary" />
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
                <Text style={styles.empty}>{i18n.t("emptyCloset")}</Text>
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