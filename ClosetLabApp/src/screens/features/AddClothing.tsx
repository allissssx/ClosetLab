import { useState } from "react";
import { View,Text, Alert, ImageBackground, FlatList, ScrollView, Image, Pressable, StyleSheet, Switch } from "react-native"
import { categorias, clothes } from "../../utils/prendas";
import Sectiontitle from "../../components/SectionTitle";
import CustomButton from "../../components/CustomButton";
import { RootStackScreenProps } from "../../utils/types/NavigationTypes";
import { Ionicons } from "@expo/vector-icons";
import CustomInput from "../../components/CustomInput";
import { ThemeColors, useTheme } from "../../contexts/ThemeContext";
import { i18n, useLanguage } from "../../contexts/LanguageContext";
import { useClothes } from "../../contexts/ClothesContext";
import * as ImagePicker from "expo-image-picker";
import CustomDropdown from "../../components/CustomDropdown";


type Props = RootStackScreenProps<"AddClothingScreen">;

export default function AddClothing(){
    const [nombre, setNombre] = useState("");
    const [categoria, setCategoria] = useState("");
    const [precio, setPrecio] = useState("");
    const [talla, setTalla] = useState("");
    const [estado, setEstado] = useState("");
    const [venta, setVenta] = useState(false);    
    const {colors} = useTheme();
    const styles = getStyles(colors);
    const { addClothing } = useClothes();
    const { language, changeLanguage } = useLanguage();
    const [image, setImage] = useState<string | null>(null);


const handlePickImage = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permissionResult.granted) {
        Alert.alert(
        "Permiso necesario",
        "Necesitamos permiso para acceder a tu galería."
        );
        return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"],
        allowsEditing: true,
        aspect: [3, 4],
        quality: 0.8,
    });

    if (!result.canceled) {
        setImage(result.assets[0].uri);
    }
    };

    const categorias = [
            { label: i18n.t("tops"), value: "top" },
            { label: i18n.t("bottoms"), value: "bottom" },
            { label: i18n.t("shoes"), value: "shoes" },
            { label: i18n.t("dresses"), value: "dress" },
            { label: i18n.t("accessories"), value: "accessory" }
        ];


    const handleSave = () => {
        if (!image) {
            Alert.alert(
                i18n.t("imageRequired"),
                i18n.t("selectClothingPhoto")
            );
            return;
        }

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

        const categoriasValidas = [
            "Top",
            "Bottom",
            "Calzado",
            "Accesorio",
            "Vestido"
        ];

        if (!categoriasValidas.includes(categoria.trim())) {
            Alert.alert(
                i18n.t("invalidCategory"),
                i18n.t("selectValidCategory")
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

        if (venta && (precio.trim() === "" || Number(precio) <= 0)) {
            Alert.alert(
                i18n.t("priceRequired"),
                i18n.t("enterValidPrice")
            );
            return;
        }

        addClothing({
            name: nombre.trim(),
            category: categoria.trim() as categorias,
            image: { uri: image },
            venta: venta,
            precio: venta ? Number(precio) : undefined,
            talla: talla.trim(),
            estado: estado.trim() || undefined
        });


        Alert.alert(i18n.t("actionCompleted"), i18n.t("clothingAdded"));

        setNombre("");
        setCategoria("");
        setPrecio("");
        setTalla("");
        setEstado("");
        setVenta(false);
        setImage(null);
    };


    return(
        <ImageBackground
        source={colors.backgroundSecondary}
        style={styles.background}
        resizeMode="cover">
        
        <View style={styles.container}>
            <Pressable style={styles.agregarimg} onPress={handlePickImage}>
                {image ? (
                    <Image source={{ uri: image }} style={styles.imagePreview} resizeMode="cover"/>
                ) : (
                    <>
                    <Ionicons name="add-circle" size={40} color={colors.primary} style={styles.icono}/>
                    <Text style={styles.texto}> {i18n.t("addClothingImage")} </Text>
                    </>
                )}
                </Pressable>

            <View>
                <CustomInput onChangeText={setNombre}
                    value={nombre}
                    placeholder={i18n.t("clothingNamePlaceholder")}
                    obligatorio={true}/>

                <CustomDropdown
                    options={categorias}
                    value={categoria}
                    onSelect={setCategoria}
                    placeholder={i18n.t("selectCategory")}
                    obligatorio
                />

                <View style={styles.inputcontainer}>
                    <CustomInput onChangeText={setEstado}
                        value={estado}
                        placeholder={i18n.t("conditionPlaceholder")}
                        obligatorio={false}/>

                    <CustomInput onChangeText={setTalla}
                        value={talla}
                        placeholder={i18n.t("sizePlaceholder")}
                        obligatorio={true}/>
                </View>
                <View style={styles.inputcontainer}>
                    <View style={styles.switchContainer}>
                        <Text style={styles.textoventa}>
                            {i18n.t("putForSale")}
                        </Text>

                        <Switch
                            value={venta}
                            onValueChange={setVenta}
                            trackColor={{ false: colors.secondary, true: colors.primary}}
                            thumbColor={colors.textSecondary}
                        />
                    </View>
                    
                    {venta && (
                        <CustomInput onChangeText={setPrecio}
                            type="number"
                            value={precio}
                            placeholder={i18n.t("pricePlaceholder")}
                            obligatorio={false}/>
                    )}
                </View>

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
    },

    switchContainer:{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '100%',
        paddingHorizontal: 15,
        paddingBottom: 20
    },
    textoventa:{
        fontFamily: 'CormorantGaramond_600SemiBold',
        fontSize: 15,
        color: colors.textSecondary,
        textAlign: 'center',
    },
    imagePreview: {
        width: "100%",
        height: "100%",
        borderRadius: 5,
    },
    picker:{
        fontFamily: 'CormorantGaramond_600SemiBold',
        fontSize: 15,
        color: colors.textSecondary,
        
    }

});