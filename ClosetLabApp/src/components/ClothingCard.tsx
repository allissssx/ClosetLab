import { View, Image, Text, StyleSheet } from "react-native";
import CustomButton from "./CustomButton";
import { ThemeColors, useTheme } from "../contexts/ThemeContext";
import { i18n, useLanguage } from "../contexts/LanguageContext";

type cardProps= {
    name: string;
    categoria: string;
    image: any;
    venta?: boolean;
    precio?: number | null;
    onAddToCart?: () => void;
}

export default function ClothingCard({name, categoria, image, venta=false, precio= 0, onAddToCart,}: cardProps){
    const {colors} = useTheme();
    const styles = getStyles(colors);
    const { language, changeLanguage } = useLanguage();

    const formatearPrecio = (precio: number): string => {
    return `L ${precio.toFixed(2)}`;
    };
    return(
        <View style={styles.container}>
            <Image source={{ uri: image }} style={styles.imagen}/>
            <Text style={styles.nombre}>{name}</Text>
            <Text style={styles.categ}>{categoria}</Text>
            {venta &&(
                <View>
                    <CustomButton title={i18n.t("addCart")} onPressButton={onAddToCart ?? (() => {})} variant="tertiary" />
                    <Text style={styles.precio} > {precio!=null ? formatearPrecio(precio) : null}  </Text>
                </View>
                
            )}
        </View>
    );
}

const getStyles = (colors: ThemeColors) => 
    StyleSheet.create({  
    container:{
        borderWidth: 2,
        borderColor: colors.secondary,
        borderRadius: 10,
        padding: 6,
        width: '100%',
        backgroundColor: colors.background
    },

    imagen:{
        width: '100%',
        height: 180,
        borderRadius: 10,
        resizeMode: 'cover'
    },

    nombre:{
        fontFamily: 'CormorantGaramond_600SemiBold',
        fontSize: 20,
        color: colors.text,
        textAlign: 'center'
    },

    categ:{
        fontFamily: 'CormorantGaramond_400Regular',
        fontSize: 15,
        color: colors.textSecondary,
        textAlign: 'center'
    },
    precio: {
        fontFamily: 'CormorantGaramond_400Regular',
        fontSize: 15,
        color: colors.textSecondary,
        textAlign: 'center'
    }
});