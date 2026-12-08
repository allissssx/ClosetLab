import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { useState } from "react";
import {View, TextInput, StyleSheet, KeyboardTypeOptions, TouchableOpacity, Text,} from "react-native";
import { ThemeColors, useTheme } from "../contexts/ThemeContext";
import { i18n, useLanguage } from "../contexts/LanguageContext";

type CustomInputTypes = "default" | "email" | "password" | "number";
type Props = {
    onChangeText: (text: string) => void;
    type?: CustomInputTypes;
    value: string;
    placeholder: string;
    obligatorio?: boolean;
};

export default function CustomInput({onChangeText, type = "default", value, placeholder, obligatorio = false}: Props) {
    const {colors} = useTheme();
    const styles = getStyles(type, colors);
    const { language, changeLanguage } = useLanguage();

    const [isSecureText, setIsSecureText] = useState(type === "password");

    const getError = () => {
        if (type === "email" && !value.includes("@") && value != "") return i18n.t("invalid");
        if (type === "password" && value.length < 4) return i18n.t("weak");
    }

    const CampoObligatorio = () => {
        if (obligatorio) return i18n.t("required");
    }

    const icon: (typeof MaterialIcons)["name"] | undefined =
        type === "password" ? "lock" : type === 'email' ? "email" : undefined

    const keyboardType: KeyboardTypeOptions =
        type === "email" ? "email-address" : type === "number" ? "numeric" : "default";

    const isPasswordField = type === "password";
    const error = getError();
    const campo = CampoObligatorio();

    return (
        <View style={styles.wrapper}>
            <View style={styles.inputContainer}>
                <MaterialIcons name={icon as any} size={22} color={"black"} />
                <TextInput style={styles.input} placeholder={placeholder} value={value} 
                onChangeText={onChangeText} keyboardType={keyboardType} secureTextEntry={isSecureText}/>

            {isPasswordField && (
                <TouchableOpacity onPress={() => {setIsSecureText(!isSecureText);}}>
                    <Ionicons
                        name={isSecureText ? "eye-off" : "eye"}
                        size={22}
                        color={"black"}
                    />
                </TouchableOpacity>
            )}
            </View>
            <View style ={styles.textcontainer}>
                <Text style={styles.text}>{error}</Text>
                <Text style={styles.campoObligatorio}>{campo}</Text>
            </View>
            
        </View>
  );
}

const getStyles = (type: CustomInputTypes, colors: ThemeColors) => 
    StyleSheet.create({    
        wrapper:{
        margin: 5,
        alignSelf:'center'
    },
    inputContainer: {
        backgroundColor: colors.input,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: type=== "password" ? "space-between" : undefined,
        paddingVertical: 5,
        width: "100%",
        borderColor: "white",
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 14,
    },
    input: {
        flex:1,
        fontSize: 15,
        paddingVertical: 5,
        color: "black",
        textAlign: "left",
        fontFamily: "CormorantGaramond_400Regular"
    },
    text: {
        color: colors.textSecondary,
        fontFamily: "CormorantGaramond_400Regular"
    },
    campoObligatorio:{
        color: colors.text,
    fontFamily: "CormorantGaramond_600SemiBold",
    },
    textcontainer:{
        flexDirection: "row",
        justifyContent: "space-between",
        width: "100%"
    }
});