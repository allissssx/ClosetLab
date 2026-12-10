import { useState } from "react";
import { View,Text, Alert, ImageBackground, FlatList, ScrollView, Image, Pressable, StyleSheet } from "react-native"
import { clothes } from "../utils/prendas";
import Sectiontitle from "../components/SectionTitle";
import CustomButton from "../components/CustomButton";
import { ThemeColors, useTheme } from "../contexts/ThemeContext";
import { i18n, useLanguage } from "../contexts/LanguageContext";
import { useClothes } from "../contexts/ClothesContext";
import { MainTabsScreenProps } from "../utils/types/NavigationTypes";
import { useOutfits } from "../contexts/OutfitContext";

type Props = MainTabsScreenProps<"OutfitScreen">;

export default function Outfit({ navigation }: Props){
    const {colors} = useTheme();
    const styles = getStyles(colors);
    const { language, changeLanguage } = useLanguage();
    const { clothesList } = useClothes();
    const { addOutfit } = useOutfits();
        
    const [selectedIds, setSelectedIds] = useState<string[]>([]);

    const selectedClothes = clothesList.filter(item =>
        selectedIds.includes(item.id)
    );

    const toggleClothing = (id: string) => {
        setSelectedIds(previous =>
        previous.includes(id)
            ? previous.filter(itemId => itemId !== id)
            : [...previous, id]
        );
    };

    const handleSave = () => {
        if (selectedIds.length === 0) {
            Alert.alert(
                i18n.t("nothingSelected"), 
                i18n.t("selectAtLeastOne")
            );
            return;
        }
        addOutfit(selectedIds);

        setSelectedIds([]);

        Alert.alert(
            i18n.t("actionCompleted"), 
            i18n.t("outfitReady")
        );
    };

    return(
        <ImageBackground
        source={colors.backgroundSecondary}
        style={styles.background}
        resizeMode="cover"
        >
        <FlatList
            data={clothesList}
            numColumns={2}
            keyExtractor={item => item.id}
            contentContainerStyle={styles.container}
            columnWrapperStyle={styles.row}
            ListHeaderComponent={
            <View>
                <Sectiontitle text={i18n.t("outfitTitle")} tipo="Titulo" />
                <View style={styles.preview}>
                <Text style={styles.previewtitulo}>{i18n.t("preview")}</Text>

                <ScrollView horizontal >
                    {selectedClothes.length === 0 
                    ? (<Text style={styles.previewtext}>{i18n.t("selectClothesToStart")}</Text>) 
                    : (selectedClothes.map(item => (
                        <View key={item.id} style={styles.prendapreview}>
                        <Image source={item.image} style={styles.imagenpreview}/>
                        <Text style={styles.text} >{item.name}</Text>
                        </View>
                    )))}
                </ScrollView>
                </View>
                <View style={styles.boton}>
                    <CustomButton title={i18n.t("allOutfits")} 
                    onPressButton={() => navigation.navigate("SavedOutfitsScreen")} 
                    variant="tertiary"/>
                </View>

                <Sectiontitle text={i18n.t("closetTitle")}tipo="Subtitulo" />
            </View>
            }

            renderItem={({ item }) => {
            const isSelected = selectedIds.includes(item.id);

                return (
                    <Pressable
                    style={[styles.card, isSelected && styles.selectedcard]}
                    onPress={() => toggleClothing(item.id)}>
                    <Image source={item.image} style={styles.imagen}/>
                    <Text style={styles.cardname}> {item.name}</Text>

                    <Text style={styles.text}>
                        {isSelected ? i18n.t("selected") : i18n.t("addItem")}
                    </Text>
                    </Pressable>
                );
            }}

            ListFooterComponent={
                <View style={styles.buttoncontainer}>
                    <CustomButton title={i18n.t("saveOutfit")} onPressButton={handleSave} variant="secondary"/>
                </View>
            }
        />
        </ImageBackground>
        
    )
}

const getStyles = (colors: ThemeColors) => 
    StyleSheet.create({  
    background: {
        flex: 1,
        width: '100%',
        height: '100%',
    },

    container: {
        padding: 20,
        paddingTop: 60,
    },

    preview: {
        backgroundColor: colors.secondary,
        padding: 15,
        borderRadius: 15,
        marginTop: 18,
        minHeight: 150,
    },

    previewtitulo: {
        fontFamily: 'CormorantGaramond_600SemiBold',
        fontSize: 18,
        color: colors.textSecondary,
        marginBottom: 12,
    },

    previewtext: {
        color: colors.textSecondary,
        marginVertical: 20,
        fontFamily: 'CormorantGaramond_400Regular',
    },

    prendapreview: {
        alignItems: "center",
        marginRight: 12,
    },

    imagenpreview: {
        width: 85,
        height: 100,
        borderRadius: 10,
        resizeMode: "cover",
    },

    row: {
        justifyContent: "space-between",
        marginBottom: 15,
    },

    card: {
        width: "48%",
        backgroundColor: colors.background,
        padding: 10,
        borderRadius: 10,
        borderWidth: 2,
        borderColor: colors.secondary,
    },

    selectedcard: {
        borderColor: colors.tertiary,
    },

    imagen: {
        width: "100%",
        height: 150,
        borderRadius: 8,
        resizeMode: "cover",
    },

    cardname: {
        marginTop: 8,
        fontFamily: 'CormorantGaramond_600SemiBold',
        fontSize: 18,
        color: colors.text,
        textAlign: 'center'
    },

    text: {
        fontFamily: 'CormorantGaramond_600SemiBold',
        marginTop: 5,
        color: colors.textSecondary,
        fontSize: 15,
        textAlign: 'center'
    },
    
    buttoncontainer:{
        alignItems: 'center'
    },
    boton:{ 
        alignItems: 'flex-end',
        marginBottom: 18
    }
});