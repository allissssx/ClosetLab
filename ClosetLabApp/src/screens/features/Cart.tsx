import { ImageBackground, View, StyleSheet, Image, Text, FlatList, ScrollView, Pressable } from "react-native";
import { RootStackScreenProps } from "../../utils/types/NavigationTypes";
import Sectiontitle from "../../components/SectionTitle";
import { ThemeColors, useTheme } from "../../contexts/ThemeContext";
import { useCart } from "../../contexts/CartContext";
import CustomButton from "../../components/CustomButton";
import { i18n, useLanguage } from "../../contexts/LanguageContext";


type Props = RootStackScreenProps<"CartScreen">;

export default function Cart(){
    const {colors} = useTheme();
    const styles = getStyles(colors);
    const { language, changeLanguage } = useLanguage();
    const {cartItems, addToCart, decreaseQuantity, removeFromCart, totalPrice} = useCart();

    return (
        <ImageBackground
            source={colors.backgroundSecondary}
            style={styles.background}
            resizeMode="cover">

            <View style={styles.header} >
                <Sectiontitle text={i18n.t("cart")} tipo={"Titulo"} />
            </View>
            

            {cartItems.length === 0 ? (
                <Text style={styles.empty}>{i18n.t("emptyCart")}</Text>
            ) : (
                <ScrollView style= {styles.container}>
                    {cartItems.map((item) => (
                    <View key={item.clothing.id} style={styles.product}>
                        <Image source={item.clothing.image} style={styles.image}/>

                        <View style={styles.info}>
                            <Text style={styles.text}> {item.clothing.name} </Text>

                            <Text style={styles.text}> L {(item.clothing.precio ?? 0).toFixed(2)} </Text>

                            <View style={styles.quantity}>
                                <Pressable onPress={() => decreaseQuantity(item.clothing.id)} >
                                    <Text style={styles.quantityText}> - </Text>
                                </Pressable>

                                <Text style={styles.text}> {item.quantity} </Text>

                                <Pressable onPress={() => addToCart(item.clothing)} >
                                    <Text style={styles.quantityText}> + </Text>
                                </Pressable>
                            </View>

                            <CustomButton title="Quitar"
                                onPressButton={() => removeFromCart(item.clothing.id) }
                                variant="tertiary"/>
                        </View>
                    </View>
                ))}

                
                </ScrollView>
            )}
            <View style={styles.footer}>
                    <Text style={styles.total}>
                        Total: L {totalPrice.toFixed(2)}
                    </Text>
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
    empty: {
        marginTop: 40,
        color: colors.textSecondary,
        fontFamily: "CormorantGaramond_600SemiBold",
        fontSize: 20,
        textAlign: 'center',
        paddingBottom: 5
    },
    product: {
        flexDirection: "row",
        backgroundColor: colors.background,
        padding: 10,
        marginBottom: 15,
        borderRadius: 10,
        borderWidth: 2,
        borderColor: colors.secondary
    },
    image: {
        width: 100,
        height: 130,
        borderRadius: 8,
    },
    info: {
        flex: 1,
        marginLeft: 15,
        justifyContent: "space-around",
    },
    text: {
        color: colors.textSecondary,
        fontFamily: "CormorantGaramond_600SemiBold",
        fontSize: 18,
    },
    
    quantity: {
        flexDirection: "row",
        alignItems: "center",
        gap: 15,
        
    },
    quantityText: {
        color: colors.textSecondary,
        fontFamily: "CormorantGaramond_600SemiBold",
        fontSize: 25,
    },
    footer: {
        paddingVertical: 20,
        borderTopWidth: 1,
        borderTopColor: colors.secondary,
        marginTop: 'auto',
    },
    total: {
        color: colors.textSecondary,
        fontFamily: "CormorantGaramond_600SemiBold",
        fontSize: 20,
        textAlign: "right",
        paddingRight: 20,
        marginBottom: 20
    },
    
});