import { View,Text, Image, StyleSheet, ImageBackground, Alert, FlatList, ScrollView, ActivityIndicator } from "react-native"
import { MainTabsScreenProps, RootStackParamList, RootStackScreenProps } from "../../utils/types/NavigationTypes";
import Sectiontitle from "../../components/SectionTitle";
import { ThemeColors, useTheme } from "../../contexts/ThemeContext";
import { i18n, useLanguage } from "../../contexts/LanguageContext";
import CustomButton from "../../components/CustomButton";
import { Outfit } from "../../utils/types/Outfits";
import { Clothing } from "../../utils/types/Clothing";
import { useCallback, useState } from "react";
import { supabase } from "../../lib/supabase";
import { useFocusEffect } from "@react-navigation/native";

type Props = RootStackScreenProps<"SavedOutfitsScreen">;

type OutfitWithClothes = Outfit & {
    clothesDetails: Clothing[];
};

export default function SavedOutfits(){

    const {colors} = useTheme();
    const styles = getStyles(colors);
    const { language, changeLanguage } = useLanguage();
    const [savedOutfits, setSavedOutfits] = useState<OutfitWithClothes[]>([]);
    const [loading, setLoading] = useState(true);

    const getOutfits = async () => {
        try {
            setLoading(true);
            const { data: { user }, error: userError } = await supabase.auth.getUser();

            if (userError || !user) {
                console.log("Error al obtener usuario:", userError?.message);
                return;
            }

            const { data: outfits, error: outfitsError } = await supabase
                .from("outfits").select("*").eq("user_id", user.id).order("created_at", { ascending: false });

            if (outfitsError) {
                console.log("Error al obtener conjuntos:", outfitsError.message);
                return;
            }

            if (!outfits || outfits.length === 0) {
                setSavedOutfits([]);
                setLoading(false);
                return;
            }

            const clothingIds = [...new Set(outfits.flatMap(outfit => outfit.clothes))];

            const { data: clothes, error: clothesError } = await supabase
                .from("clothing").select("*").eq("user_id", user.id).in("id", clothingIds);

            if (clothesError) {
                console.log("Error al obtener prendas:", clothesError.message);
                return;
            }

            const outfitsWithClothes = outfits.map(outfit => ({
                ...outfit,
                clothesDetails: (clothes ?? []).filter(clothing =>
                    outfit.clothes.includes(clothing.id)
                )
            }));

            setSavedOutfits(outfitsWithClothes as OutfitWithClothes[]);
            setLoading(false);

        } catch (error) {
            console.log("Error inesperado:", error);
        } 
        
        
    };

    useFocusEffect(
        useCallback(() => {
            getOutfits();
        }, [])
    );

    const handleDelete = (id: string) => {
        Alert.alert(
            i18n.t("deleteOutfit"),
            i18n.t("confirmDeleteOutfit"),
            [
                {
                    text: i18n.t("cancel"),
                    style: "cancel"
                },
                {
                    text: i18n.t("delete"),
                    style: "destructive",
                    onPress: () => deleteOutfit(id)
                }
            ]
        );
    };

    const deleteOutfit = async (id: string) => {
        const { error } = await supabase.from("outfits").delete().eq("id", id);

        if (error) {
            console.log("Error al eliminar conjunto:", error.message);
            Alert.alert("Error", error.message);
            return;
        }

        setSavedOutfits(previous =>
            previous.filter(outfit => outfit.id !== id)
        );

        Alert.alert(
            i18n.t("actionCompleted"),
            i18n.t("outfitDeleted")
        );
    };

    return (
        <ImageBackground
            source={colors.backgroundSecondary}
            style={styles.background}
            resizeMode="cover">
        <View style={styles.container} >
            <Sectiontitle text={i18n.t("myOutfits")} tipo="Titulo" />
            {loading ? (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color={colors.secondary}/>
            </View>
            ) : (
            <> 
            {savedOutfits.length === 0 ? (
                <Text style={styles.empty}>{i18n.t("emptyCloset")}</Text>
            ) : (
            <FlatList
                data={savedOutfits}
                keyExtractor={item => item.id}
                ListEmptyComponent={
                <View style={styles.emptyContainer}>
                    <Text style={styles.emptyTitle}>{i18n.t("noSavedOutfits")}</Text>
                    <Text style={styles.emptyText}>{i18n.t("goToOutfit")} </Text>

                </View>
                }
                renderItem={({ item }) => (
                <View style={styles.outfitCard}>
                        <View style={styles.outfitHeader}>
                            <Text style={styles.outfitName}>{item.name}</Text>
                            <Text style={styles.quantity}>{item.clothes.length} {i18n.t("items")} </Text>
                        </View>

                    <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={true}
                    contentContainerStyle={styles.imagesContainer}>
                    {item.clothesDetails.map(clothing => (
                        <View key={clothing.id} style={styles.clothingItem} >
                        <Image source={{ uri: clothing.image }}
                            style={styles.clothingImage}
                            resizeMode="cover" />
                        <Text style={styles.clothingName} numberOfLines={2}> {clothing.name}</Text>
                        </View>
                    ))}
                    </ScrollView>

                    <View style={styles.deleteButton}>
                    <CustomButton title="Eliminar conjunto" onPressButton={() => handleDelete(item.id)} variant="secondary"/>
                    </View>
                </View>
                )}
            />
             )}
            </>
            )}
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

    container: {
        padding: 15,
        paddingBottom: 30,
        paddingTop: 60,
        marginBottom: 80
    },

    emptyContainer: {
        alignItems: "center",
        justifyContent: "center",
        padding: 25,
        marginTop: 80,
    },

    emptyTitle: {
        color: colors.textSecondary,
        fontFamily: "CormorantGaramond_600SemiBold",
        fontSize: 20,
        textAlign: "center",
        marginBottom: 10,
    },

    emptyText: {
        color: colors.text,
        fontFamily: "CormorantGaramond_600SemiBold",
        fontSize: 15,
        textAlign: "center",
    },

    outfitCard: {
        backgroundColor: colors.background,
        borderRadius: 12,
        padding: 15,
        marginTop: 15,
        borderColor: colors.secondary,
        borderWidth: 1,
    },

    outfitHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 12,
    },

    outfitName: {
        color: colors.textSecondary,
        fontSize: 18,
        fontFamily: "CormorantGaramond_600SemiBold",
    },

    quantity: {
        color: colors.text,
        fontSize: 16,
        fontFamily: "CormorantGaramond_600SemiBold",
    },

    imagesContainer: {
        gap: 12,
        paddingVertical: 5,
    },

    clothingItem: {
        width: 95,
        alignItems: "center",
    },

    clothingImage: {
        width: 90,
        height: 115,
        borderRadius: 8,
    },

    clothingName: {
        color: colors.text,
        fontSize: 15,
        textAlign: "center",
        marginTop: 5,
        fontFamily: "CormorantGaramond_600SemiBold",
    },

    deleteButton: {
        alignItems: 'center'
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