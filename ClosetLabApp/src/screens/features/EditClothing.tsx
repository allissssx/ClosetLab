import { useCallback, useState } from "react";
import { View,Text, Alert, ImageBackground, FlatList, ScrollView, Image, Pressable, StyleSheet, Switch } from "react-native"
import CustomButton from "../../components/CustomButton";
import { RootStackScreenProps } from "../../utils/types/NavigationTypes";
import { Ionicons } from "@expo/vector-icons";
import CustomInput from "../../components/CustomInput";
import { ThemeColors, useTheme } from "../../contexts/ThemeContext";
import { i18n, useLanguage } from "../../contexts/LanguageContext";
import * as ImagePicker from "expo-image-picker";
import CustomDropdown from "../../components/CustomDropdown";
import { Clothing, ClothingCategory, NewClothingInput, UpdateClothingInput } from "../../utils/types/Clothing";
import { supabase } from "../../lib/supabase";
import * as FileSystem from "expo-file-system/legacy";
import { decode } from "base64-arraybuffer";
import { useFocusEffect } from "@react-navigation/native";


type Props = RootStackScreenProps<"EditClothingScreen">;

export default function EditClothing({ navigation, route }: Props){
    const { id } = route.params;
    const [nombre, setNombre] = useState("");
    const [categoria, setCategoria] = useState<ClothingCategory | "">("");
    const [precio, setPrecio] = useState("");
    const [talla, setTalla] = useState("");
    const [estado, setEstado] = useState("");
    const [venta, setVenta] = useState(false);    
    const {colors} = useTheme();
    const styles = getStyles(colors);
    const { language, changeLanguage } = useLanguage();
    const [image, setImage] = useState<string | null>(null);
    const [clothes, setClothes] = useState<Clothing | null>(null);
    const [loading, setLoading] = useState(true);
    const [originalImage, setOriginalImage] = useState<string | null>(null);
    const [saving, setSaving] = useState(false);

    const getClothing = async () => {
        try{
            setLoading(true);
        
            const { data, error } = await supabase.from("clothing").select("*").eq("id", id).single();
        
            if (error) {throw error}

            setClothes(data as Clothing);
            
            setNombre(data.name);
            setCategoria(data.category);
            setImage(data.image);
            setOriginalImage(data.image);
            setTalla(data.talla);
            setEstado(data.estado);
            setPrecio(String(data.precio ?? ""));
            setVenta(data.venta);
        }catch(error){
            console.log("Error al obtener la prenda:", error);
            setClothes(null);
        } finally {
            setLoading(false);
        }
    };
    
    useFocusEffect(
        useCallback(() => {
            getClothing();
        }, [id])
    );


    const handlePickImage = async () => {
        const permissionResult =
            await ImagePicker.requestMediaLibraryPermissionsAsync();

        if (!permissionResult.granted) {
            Alert.alert("Permiso necesario", "Necesitamos acceso a tu galería.");
            return;
        }

        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ["images"],
            allowsEditing: true,
            aspect: [3, 4],
            quality: 0.8,
        });

        if (!result.canceled) {
            console.log("Imagen seleccionada:", result.assets[0]);
            console.log("URI seleccionada:", result.assets[0].uri);

            setImage(result.assets[0].uri);
        }
    };

    const uploadImage = async (uri: string, userId: string) => {
        try {
            const base64 = await FileSystem.readAsStringAsync(uri, {
            encoding: FileSystem.EncodingType.Base64,
            });

            if (!base64) {
            throw new Error("No se pudo leer el archivo");
            }

            const arrayBuffer = decode(base64);

            console.log("Tamaño de imagen:", arrayBuffer.byteLength);

            const filePath = `${userId}/${Date.now()}.jpg`;

            const { error } = await supabase.storage.from("clothing-images").upload(filePath, arrayBuffer, {
                contentType: "image/jpeg",
                upsert: false,
            });

            if (error) {throw error}

            const { data } = supabase.storage.from("clothing-images").getPublicUrl(filePath);

            console.log("Imagen subida:", data.publicUrl);

            return data.publicUrl;

        } catch (error) {
            console.log("Error al subir imagen:", error);
            return null;
        }
    };

    const categorias = [
        { label: i18n.t("tops"), value: "Top" },
        { label: i18n.t("bottoms"), value: "Bottom" },
        { label: i18n.t("shoes"), value: "Calzado" },
        { label: i18n.t("dresses"), value: "Vestido" },
        { label: i18n.t("accessories"), value: "Accesorio" }
    ];


    const handleSave = async () => {
        if (!image) {
            Alert.alert(
                i18n.t("imageRequired"),
                i18n.t("selectClothingPhoto")
            );
            return;
        }

        let imageUrl: string = image;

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

        const categoriasValidas: ClothingCategory[] = [
            "Top",
            "Bottom",
            "Calzado",
            "Accesorio",
            "Vestido"
        ];

        if (!categoriasValidas.includes(categoria as ClothingCategory)) {
            Alert.alert(
                i18n.t("invalidCategory"),
                i18n.t("selectValidCategory")
            );
            return;
        }

        if (talla.trim() === "") {
            Alert.alert(
                i18n.t("conditionRequired"),
                i18n.t("enterCondition")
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
        setSaving(true);

        try{
            const { data: { user }, error: userError } = await supabase.auth.getUser();

        if (userError || !user) {
            Alert.alert("Error", "No se pudo identificar al usuario autenticado.");
            return;
        }
        
        if (image !== originalImage) {
            const uploadedImage = await uploadImage(image, user.id);

            if (!uploadedImage) {
                Alert.alert("Error", i18n.t("imageerror"));
                return;
            }

            imageUrl = uploadedImage;
        }

        const updateClothing: UpdateClothingInput = {
            name: nombre.trim(),
            category: categoria as ClothingCategory,
            image: imageUrl,
            talla: talla.trim(),
            estado: estado.trim(),
            venta: venta,
            precio: venta ? Number(precio) : null,
        };

        const { error } = await supabase.from("clothing").update(updateClothing).eq("id", id).eq("user_id", user.id)
        
        if (error) {throw error;}

        Alert.alert(
            i18n.t("actionCompleted"),
            i18n.t("clothingUpdatedSuccessfully")
        );

        navigation.goBack();

        setNombre("");
        setCategoria("");
        setPrecio("");
        setTalla("");
        setEstado("");
        setVenta(false);
        setImage(null);
        } catch (error) {
            console.log("Error al actualizar la prenda:", error);
            Alert.alert("Error", "No se pudieron guardar los cambios.");
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = (id: string) => {
        Alert.alert(
            i18n.t("deleteClothing"),
            i18n.t("confirmDeleteClothing"),
            [
                {
                    text: i18n.t("cancel"),
                    style: "cancel"
                },
                {
                    text: i18n.t("delete"),
                    style: "destructive",
                    onPress: () => deleteClothing(id)
                },
            ]
        );
        
    };

    const deleteClothing = async (id: string) => {
        const { error } = await supabase.from("clothing").delete().eq("id", id);

        if (error) {
            console.log("Error al eliminar prenda:", error.message);
            Alert.alert("Error", error.message);
            return;
        }
        Alert.alert(
            i18n.t("actionCompleted"),
            i18n.t("clothingDeleted")
        );
        navigation.goBack();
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
                    onSelect={(value) => setCategoria(value as ClothingCategory)}
                    placeholder={i18n.t("selectCategory")}
                    obligatorio
                />

                <View style={styles.inputcontainer}>
                    <CustomInput onChangeText={setEstado}
                        value={estado}
                        placeholder={i18n.t("conditionPlaceholder")}
                        obligatorio={true}/>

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

            <CustomButton title={saving ? i18n.t("saving") : i18n.t("updateClothing")}
            onPressButton={handleSave} variant="secondary"
            disabled={saving ? true : false} />
            <CustomButton title={i18n.t("deleteClothing")} onPressButton={() => handleDelete(id)} variant="primary"/>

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
        paddingTop: 30,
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