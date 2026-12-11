import { useState } from "react";
import { View, Text, StyleSheet, ImageBackground, Alert } from "react-native";
import CustomInput from "../components/CustomInput";
import CustomButton from "../components/CustomButton";
import Sectiontitle from "../components/SectionTitle";
import { useAuth } from "../contexts/AuthContext";
import { ThemeColors, useTheme } from "../contexts/ThemeContext";
import { i18n, useLanguage } from "../contexts/LanguageContext";


export default function Register ({navigation} : any){

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [nombre, setNombre] = useState("");
    const [apellido, setApellido] = useState("");
    const [user, setUser] = useState("");
    const {register} = useAuth();
    const {colors} = useTheme();
    const styles = getStyles(colors);
    const { language, changeLanguage } = useLanguage();
 
    const handleOnPressSignUp = async () => {
        try {
            if (email.trim() === "" && password.trim() === ""
                && nombre.trim() === "") {
                Alert.alert(
                    i18n.t("requiredFields"),
                    i18n.t("enterData")
                );
                return;
            }

            if (email.trim() === "") {
                Alert.alert(
                    i18n.t("emailRequired"),
                    i18n.t("enterEmail")
                );
                return;
            }

            if (password.trim() === "") {
                Alert.alert(
                    i18n.t("passwordRequired"),
                    i18n.t("enterPassword")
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

            if(!email.includes("@")){
                Alert.alert(
                    i18n.t("invalidEmailTitle"),
                    i18n.t("invalidEmailMessage")
                );
                return;
            }

            if(password.length < 6){
                Alert.alert(
                    i18n.t("weakPasswordTitle"),
                    i18n.t("weakPasswordMessage")
                );
                return;
            }
        
            await register(email, password, nombre, apellido);

            Alert.alert(
                "Registro exitoso",
                "Tu cuenta ha sido creada correctamente."
            );

        } catch (error: any) {
            Alert.alert(
                "Error al registrarse",
                error.message || "No fue posible crear tu cuenta."
            );
        }
    };

    const handleOnPressLogIn = () => {
        navigation.navigate("LoginScreen")
    }


    return(
        <ImageBackground
                source={colors.backgroundPrimary}
                style={styles.background}
                resizeMode="cover"
                >
        <View style={styles.container}>
            <Sectiontitle text= {i18n.t("register")} tipo= "Titulo"/>
            
            <CustomInput  
                onChangeText={setNombre}
                value={nombre}
                placeholder={i18n.t("name")}
                obligatorio= {true}
            />

            <CustomInput  
                onChangeText={setApellido}
                value={apellido}
                placeholder={i18n.t("lastname")}
            />
            
            <CustomInput  
                onChangeText={setEmail}
                value={email}
                placeholder={i18n.t("email")}
                type='email'
                obligatorio= {true}
            />

            <CustomInput  
                onChangeText={setPassword}
                value={password}
                placeholder={i18n.t("password")}
                type='password'
                obligatorio= {true}
            />


            <View style ={styles.buttonsContainer}>
                <CustomButton title = {i18n.t("register")} onPressButton={handleOnPressSignUp} />
                <View style ={styles.loginButton}>
                    <Text style={styles.text}>{i18n.t("already")}</Text>
                    <CustomButton title = {i18n.t("login")}onPressButton={handleOnPressLogIn} variant='tertiary'/>
                </View>
            </View>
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
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 40
    },
    buttonsContainer:{
        padding: 15,
        alignItems: "center"
    },

    loginButton:{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
    },
    text:{
        fontSize: 15,
        color: colors.text, 
        fontFamily: "CormorantGaramond_600SemiBold",
        letterSpacing: 0.3,
    }
    });