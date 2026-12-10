import { View,Text, Image, StyleSheet, ImageBackground, Alert, FlatList, ScrollView } from "react-native"
import { MainTabsScreenProps, RootStackParamList, RootStackScreenProps } from "../../utils/types/NavigationTypes";
import { clothes } from "../../utils/prendas";
import Sectiontitle from "../../components/SectionTitle";
import { ThemeColors, useTheme } from "../../contexts/ThemeContext";
import { i18n, useLanguage } from "../../contexts/LanguageContext";
import { useClothes } from "../../contexts/ClothesContext";
import { useOutfits } from "../../contexts/OutfitContext";
import CustomButton from "../../components/CustomButton";

type Props = RootStackScreenProps<"SavedOutfitsScreen">;


export default function SavedOutfits(){

    const {colors} = useTheme();
    const styles = getStyles(colors);
    const { language, changeLanguage } = useLanguage();
    const { savedOutfits, removeOutfit } = useOutfits();
    const { clothesList } = useClothes();

    const outfitsWithClothes = savedOutfits.map(outfit => ({
        ...outfit, clothes: clothesList.filter(item =>
            outfit.clothingIds.includes(item.id)
        ),
    }));

    const handleDelete = (id: string) => {
        Alert.alert(
            i18n.t("deleteOutfit"),
            i18n.t("confirmDeleteOutfit"),
            [
                {
                    text: i18n.t("cancel"),
                    style: "cancel",
                },
                {
                    text: i18n.t("delete"),
                    style: "destructive",
                    onPress: () => removeOutfit(id),
                },
            ]
        );
    };

    return (
        <ImageBackground
            source={colors.backgroundSecondary}
            style={styles.background}
            resizeMode="cover">
        
        <View style={styles.container} >
            <Sectiontitle text={"Mis Conjuntos"} tipo="Titulo" />
            <FlatList
                data={outfitsWithClothes}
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
                    {item.clothes.map(clothing => (
                        <View key={clothing.id} style={styles.clothingItem} >
                        <Image source={clothing.image}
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
});