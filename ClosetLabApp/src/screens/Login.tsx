import { useState } from "react";
import { View, Text, StyleSheet, ImageBackground, Alert, Switch } from "react-native";
import CustomInput from "../components/CustomInput";
import CustomButton from "../components/CustomButton";
import Sectiontitle from "../components/SectionTitle";
import { useAuth } from "../contexts/AuthContext";
import { ThemeColors, useTheme } from "../contexts/ThemeContext";


export default function Login ({navigation} : any){

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const {login} = useAuth();
    const {colors, toggleTheme, isDark} = useTheme();
    const styles= getStyles(colors);

    const handleOnPressLogIn = async () => {
        try{
            if (email.trim() === "" && password.trim() === "") {
                Alert.alert(
                    "Campos obligatorios",
                    "Por favor, ingresa tu correo y contraseña."
                );
                return;
            }

            if (email.trim() === "") {
                Alert.alert(
                    "Correo requerido",
                    "Por favor, ingresa tu correo electrónico."
                );
                return;
            }

            if (password.trim() === "") {
                Alert.alert(
                    "Contraseña requerida",
                    "Por favor, ingresa tu contraseña."
                );
            return;
            }

            if(!email.includes("@")){
                Alert.alert(
                    "Esta ingresando un correo invalido",
                    "Por favor, ingresa un correo valido"
                );
                
                return;
            }
            await login(email, password);
            navigation.navigate("TabScreen", {email});
        }catch(error: any){
            console.log("error al iniciar sesion", error.message)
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
            <Switch value={isDark} onValueChange={toggleTheme} 
                        thumbColor={isDark ? colors.primary : colors.secondary}
                        trackColor={{false: colors.primary, true: colors.secondary}}/>
            <Sectiontitle text= "Iniciar Sesión" tipo= "Titulo"/>
            
            <CustomInput  
                onChangeText={setEmail}
                value={email}
                placeholder='Correo'
                type='email'
            />

            <CustomInput  
                onChangeText={setPassword}
                value={password}
                placeholder='Contraseña'
                type='password'
            />
            <CustomButton title = "¿Olvidaste tu contraseña?" onPressButton={handleOnPressForgotPwd} variant='tertiary' disabled />


            <View style ={styles.buttonsContainer}>
                <CustomButton title = "Iniciar Sesión" onPressButton={handleOnPressLogIn} />
                <CustomButton title = "Registrarse" onPressButton={handleOnPressSignUp} variant='secondary'/>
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

