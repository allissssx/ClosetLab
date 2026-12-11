import { useState } from "react";
import { View, Text, StyleSheet, ImageBackground, Alert, Switch } from "react-native";
import CustomInput from "../components/CustomInput";
import CustomButton from "../components/CustomButton";
import Sectiontitle from "../components/SectionTitle";
import { useAuth } from "../contexts/AuthContext";
import { ThemeColors, useTheme } from "../contexts/ThemeContext";
import { i18n, useLanguage } from "../contexts/LanguageContext";


export default function Login ({navigation} : any){

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const {login} = useAuth();
    const {colors, toggleTheme, isDark} = useTheme();
    const styles= getStyles(colors);
    const { language, changeLanguage } = useLanguage();


    const handleOnPressLogIn = async () => {
        try{
            if (email.trim() === "" && password.trim() === "") {
                Alert.alert(
                    i18n.t("requiredFields"),
                    i18n.t("enterEmailPassword")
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

            if(!email.includes("@")){
                Alert.alert(
                    i18n.t("invalidEmailTitle"),
                    i18n.t("invalidEmailMessage")
                );

                return;
            }

            await login(email, password);

        }catch(error: any){
            Alert.alert(
                "Error al iniciar sesión",
                error.message || "No fue posible iniciar sesión."
            );
        }
        
    };

    const handleOnPressSignUp = () => {
        navigation.navigate("RegisterScreen")
    }

    const handleOnPressForgotPwd = () => {
        console.log("");
    }


    return(
        <ImageBackground
                source={colors.backgroundPrimary}
                style={styles.background}
                resizeMode="cover"
                >
        <View style={styles.container}>

            <Sectiontitle text= {i18n.t("login")} tipo= "Titulo"/>
            
            <CustomInput  
                onChangeText={setEmail}
                value={email}
                placeholder={i18n.t("email")}
                type='email'
            />

            <CustomInput  
                onChangeText={setPassword}
                value={password}
                placeholder={i18n.t("password")}
                type='password'
            />
            <CustomButton title = {i18n.t("forgot")} onPressButton={handleOnPressForgotPwd} variant='tertiary' disabled />


            <View style ={styles.buttonsContainer}>
                <CustomButton title = {i18n.t("login")} onPressButton={handleOnPressLogIn} />
                <CustomButton title = {i18n.t("register")} onPressButton={handleOnPressSignUp} variant='secondary'/>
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
        paddingHorizontal:40
    },
    buttonsContainer:{
        padding: 15,
        alignItems: "center"
    }
    });

