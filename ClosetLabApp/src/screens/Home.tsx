import { View,Text, StyleSheet, ScrollView, ImageBackground, Switch, ActivityIndicator } from "react-native"
import ImageCarousel from "../components/ImageCarousel";
import Sectiontitle from "../components/SectionTitle";
import CustomButton from "../components/CustomButton";
import { ThemeColors, useTheme } from "../contexts/ThemeContext";
import { i18n, useLanguage } from "../contexts/LanguageContext";
import { useFocusEffect } from "@react-navigation/native";
import { useCallback, useState } from "react";
import { Clothing } from "../utils/types/Clothing";
import { supabase } from "../lib/supabase";


export default function Home({navigation} : any){

    const {colors, toggleTheme, isDark} = useTheme();
    const styles= getStyles(colors);
    const { language, changeLanguage } = useLanguage();
    const [images, setImages] = useState<string[]>([]);
    const [loading, setLoading] = useState(true);
    
    const getClothes = async () => {
        setLoading(true);
        const { data: { user }, error: userError } =
            await supabase.auth.getUser();

        if (userError || !user) {
            console.log("Error al obtener usuario:", userError?.message);
            return;
        }

        const { data, error } = await supabase.from("clothing").select("image").eq("user_id", user.id);

        if (error) {
            console.log("Error al obtener imágenes:", error.message);
        } else {
            const imageList = data.map((item) => item.image);
            setImages(imageList);
        }

        setLoading(false);
    };
    
    useFocusEffect(
        useCallback(() => {
            getClothes();
        }, [])
    );
    

    const handleOnPressCloset = () => {
        navigation.navigate("ClosetScreen")
    }
    const handleOnPressOutfit = () => {
        navigation.navigate("OutfitScreen")
    }
    const handleOnPressStore = () => {
        navigation.navigate("StoreScreen")
    }
    return(
        <ImageBackground
                source={colors.backgroundSecondary}
                style={styles.background}
                resizeMode="cover"
                >
        <ScrollView style={styles.container}>
        {loading ? (
        <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={colors.secondary}/>
        </View>
        ) : (
            <>
            <View style={styles.titles}>
                <Sectiontitle text={"ClosetLab"} tipo={"Titulo"} />
                <Sectiontitle text={i18n.t("header")} tipo={"Subtitulo"} />
            </View>

            <View style={styles.carousel}>
                <ImageCarousel images={images} />
                <CustomButton title={i18n.t("allclothing")} onPressButton={handleOnPressCloset} variant="primary" />
                <CustomButton title={i18n.t("create")} onPressButton={handleOnPressOutfit} variant="secondary" />
            </View>

            <View style={styles.tienda}>
                <Text style={styles.texto}>{i18n.t("storetext")}</Text>
                <CustomButton title={i18n.t("goStore")} onPressButton={handleOnPressStore} variant="primary" />
            </View>
            </>
        )}
        </ScrollView>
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
        paddingVertical: 60,
        
    },
    titles:{
        alignItems: "center",
        paddingBottom: 20
    },

    carousel:{
        padding: 40,
        alignItems: 'center',
        marginBottom: 40,
        borderWidth: 1,
        borderColor: colors.secondary,
        borderRadius: 10
    },
    texto:{
        color: colors.textSecondary,
        fontFamily: "CormorantGaramond_600SemiBold",
        fontSize: 20,
        textAlign: 'center',
        paddingBottom: 5
    },
    tienda:{
        padding: 25,
        alignItems: 'center',
        marginBottom: 80,
        borderWidth: 1,
        borderColor: colors.secondary,
        borderRadius: 10
    },

    loadingContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        minHeight: 500,
    },
});