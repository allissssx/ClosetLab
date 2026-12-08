import { useState } from "react";
import { View,Text, Alert, ImageBackground, FlatList, ScrollView, Image, Pressable, StyleSheet } from "react-native"
import { clothes } from "../../utils/prendas";
import Sectiontitle from "../../components/SectionTitle";
import CustomButton from "../../components/CustomButton";
import { RootStackScreenProps } from "../../utils/types/NavigationTypes";
import { Ionicons } from "@expo/vector-icons";
import CustomInput from "../../components/CustomInput";
import { ThemeColors, useTheme } from "../../contexts/ThemeContext";
import { i18n, useLanguage } from "../../contexts/LanguageContext";

type Props = RootStackScreenProps<"AddClothingScreen">;

export default function AddClothing(){
    const [nombre, setNombre] = useState("");
    const [categoria, setCategoria] = useState("");
    const [precio, setPrecio] = useState("");
    const [talla, setTalla] = useState("");
    const [estado, setEstado] = useState("");
    
    const {colors} = useTheme();
    const styles = getStyles(colors);

    const { language, changeLanguage } = useLanguage();

    const handleSave = () => {
        if (nombre.trim() === "" && categoria.trim() === ""
            && talla.trim() === "") {
            Alert.alert(
                i18n.t("requiredFields"),
                i18n.t("enterRequiredClothingData")
            );
            return;
        }

        if (nombre.trim() === "") {
            Alert.alert(
                i18n.t("nameRequired"),
                i18n.t("enterName")
            );
            return;
        }

        if (categoria.trim() === "") {
            Alert.alert(
                i18n.t("categoryRequired"),
                i18n.t("enterCategory")
            );
            return;
        }

        if (talla.trim() === "") {
            Alert.alert(
                i18n.t("sizeRequired"),
                i18n.t("enterSize")
            );
            return;
        }

        Alert.alert(i18n.t("actionCompleted"), i18n.t("clothingAdded"));
    };

    return(
        <ImageBackground
        source={colors.backgroundSecondary}
        style={styles.background}
        resizeMode="cover">
        
        <View style={styles.container}>
            <View style={styles.agregarimg}>
                <Ionicons name={"add-circle"} size={30} color={colors.primary} style={styles.icono} />
                <Text style={styles.texto}>{i18n.t("addClothingImage")}</Text>
            </View>
            <View>
                <CustomInput onChangeText={setNombre}
                    value={nombre}
                    placeholder={i18n.t("clothingNamePlaceholder")}
                    obligatorio={true}/>

                <CustomInput onChangeText={setCategoria}
                    value={categoria}
                    placeholder={i18n.t("categoryPlaceholder")}
                    obligatorio={true}/>

                <View style={styles.inputcontainer}>
                    <CustomInput onChangeText={setPrecio}
                        type="number"
                        value={precio}
                        placeholder={i18n.t("pricePlaceholder")}
                        obligatorio={false}/>

                    <CustomInput onChangeText={setTalla}
                        value={talla}
                        placeholder={i18n.t("sizePlaceholder")}
                        obligatorio={true}/>

                </View>

                <CustomInput onChangeText={setEstado}
                    value={estado}
                    placeholder={i18n.t("conditionPlaceholder")}
                    obligatorio={false}/>

            </View>

            <CustomButton title={i18n.t("saveClothing")} onPressButton={handleSave} variant="secondary"/>

        </View>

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
        alignItems: 'center',
    },

    agregarimg:{
        borderWidth: 3,
        borderColor: colors.primary,
        borderRadius: 8,
        width: "80%",
        height: 300,
        padding: 20,
        marginVertical: 30
    },
    inputcontainer:{
        width: '50%',
        flexDirection: 'row',
    },

    texto:{
        fontFamily: 'CormorantGaramond_600SemiBold',
        fontSize: 18,
        color: colors.textSecondary,
        textAlign: 'center',
        marginTop: 'auto'
    },
    icono:{
        alignSelf: 'center',
        marginTop: '45%'
    }

});