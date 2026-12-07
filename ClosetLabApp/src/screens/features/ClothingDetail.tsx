import { View,Text, Image, StyleSheet, ImageBackground } from "react-native"
import { MainTabsScreenProps, RootStackParamList, RootStackScreenProps } from "../../utils/types/NavigationTypes";
import { clothes } from "../../utils/prendas";
import Sectiontitle from "../../components/SectionTitle";
import { ThemeColors, useTheme } from "../../contexts/ThemeContext";

type Props = RootStackScreenProps<"ClothingDetailScreen">;


export default function ClothingDetail({ route }: Props){

    const { id } = route.params;
    const prenda = clothes.find(item => item.id === id);

    const {colors} = useTheme();
    const styles = getStyles(colors);

    if (!prenda) {
        return (
            <View>
                <Text>No se encontró la prenda</Text>
            </View>
        );
    }

    return (
        <ImageBackground
            source={colors.backgroundSecondary}
            style={styles.background}
            resizeMode="cover">
        <View style={styles.imagecontainer}>
            <Sectiontitle text={"Info. Prenda"} tipo={"Titulo"} />
            <Image source={prenda.image} style={styles.image} />
        </View>
        <View style={styles.textcontainer}>
            <Text style={styles.texto}>{prenda.name}</Text>
            <Text style={styles.texto}>Categoria: {prenda.category}</Text>
            <Text style={styles.texto}>{prenda.precio!=null ?  "Precio: L " + prenda.precio : "Precio: -----"}</Text>
            <Text style={styles.texto}>Talla: {prenda.talla}</Text>
            <Text style={styles.texto}>Estado: {prenda.estado}</Text>
            <Text style={styles.texto}>{prenda.venta===true ? "Disponible para venta: Si" : "Disponible para venta: No"}</Text>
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
    imagecontainer: {
        alignItems: 'center',
        padding: 20,
        marginTop: 80,
        gap: 30
    },
    image: {
        borderRadius: 8,
        width: "80%",
        height: 300,
        resizeMode: "cover",
    },
    texto:{
        fontFamily: 'CormorantGaramond_400Regular',
        fontSize: 20,
        color: colors.textSecondary,
        textAlign: 'center'
    },
    textcontainer:{
        paddingHorizontal: 20,

    }
});