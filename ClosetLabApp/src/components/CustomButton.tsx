import { Pressable, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { CustomButtonProps, CustomButtonVariant } from "../utils/types/ButtonProps";
import { ThemeColors, useTheme } from "../contexts/ThemeContext";

export default function CustomButton({title, onPressButton, variant = "primary", disabled=false}: CustomButtonProps){
    const {colors} = useTheme();
    const styles = getStyles(variant, colors);

    return(
        <Pressable style={styles.button} onPress={onPressButton} disabled={disabled}>
            <Text style={styles.buttonText}>{title}</Text>
        </Pressable>
    )
}

const getStyles = (variant: CustomButtonVariant, colors: ThemeColors) => 
    StyleSheet.create({
        button:{
        backgroundColor: variant === "primary" ? colors.primary : 
                                variant === "secondary" ?  colors.secondary : 'transparent' ,
            width:  variant === "tertiary" ? "auto" : 250,
            paddingVertical: variant === "tertiary" ? 5 : 15,
            paddingHorizontal: 8,
            borderRadius: 8,
            alignItems: 'center',
            marginTop: variant === "tertiary" ? 3 : 15,
        },
        buttonText:{
            color: variant === "tertiary" ? colors.textSecondary : 'white',
            fontWeight: '500',
            fontSize: variant === "tertiary" ? 15 : 20,
            letterSpacing: 0.3,
            fontFamily: "CormorantGaramond_400Regular",
            textDecorationLine: variant==="tertiary" ? "underline" : undefined
        }
    })