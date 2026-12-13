import { View, Text, ImageBackground, StyleSheet, ScrollView, Image, Switch, Alert} from "react-native";
import Sectiontitle from "../components/SectionTitle";
import CustomButton from "../components/CustomButton";
import { ThemeColors, useTheme } from "../contexts/ThemeContext";
import { i18n, useLanguage } from "../contexts/LanguageContext";
import { useAuth } from "../contexts/AuthContext";


export default function Profile() {

    const {colors, toggleTheme, isDark} = useTheme();
    const styles= getStyles(colors);
    const { language, changeLanguage } = useLanguage();
    const { logout, user } = useAuth();
    
    const email = user?.email ?? "Sin correo";
    const firstName = user?.user_metadata?.first_name ?? "";
    const lastName = user?.user_metadata?.last_name ?? "";
    const fullName = `${firstName} ${lastName}`.trim() || "Usuario";
    

    const handleLogout = async () => {
    try {
        await logout();
    } catch (error: any) {
        Alert.alert(
            "Error",
            error.message || "No fue posible cerrar sesión."
        );
    }
    };

    return (
        
        <ImageBackground
            source={colors.backgroundSecondary}
            style={styles.background}
            resizeMode="cover">
                
            <ScrollView style={styles.container}>
                <View style={styles.header}>
                    <Sectiontitle text={i18n.t("profile")} tipo={"Titulo"}  />
                    <Image source={require('../../assets/perfil.jpg')} style={styles.imagen}/>
                    <CustomButton title={i18n.t("edit")} onPressButton={()=>{}} variant="tertiary"/>
                </View>
                
                <View style={styles.caja}>
                    <Text style={styles.texto}>{i18n.t("name")}: {fullName}</Text>
                    <Text style={styles.texto}>{i18n.t("email")}: {email}</Text>
                </View>

                <View>
                    <View style={styles.switchContainer} >
                        <Text style={styles.texto} >{i18n.t("theme")}: {isDark? i18n.t("dark") :i18n.t("light")} </Text>
                        <Switch value={isDark} onValueChange={toggleTheme} 
                        thumbColor={isDark ? colors.primary : colors.secondary}
                        trackColor={{false: colors.primary, true: colors.secondary}}/>
                    </View>

                    <View style={styles.switchContainer} >
                        <Text style={styles.texto}>{i18n.t("language")} {language==="en"? "English" : "Español"} </Text>
                        <Switch value={language === "en"} onValueChange={(value) => changeLanguage(value ? "en" : "es")}
                        thumbColor={isDark ? colors.primary : colors.secondary}
                        trackColor={{false: colors.primary, true: colors.secondary}}/>
                    </View>
                </View>

                <CustomButton title={i18n.t("change")} onPressButton={()=>{}} variant="tertiary"/>
                
            </ScrollView>

                <View style={styles.boton}>
                    <CustomButton title={i18n.t("logout")} onPressButton={handleLogout} variant="primary"/>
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
        paddingVertical: 60,
        flex: 1
    },

    imagen:{
        width: 150,
        height: 150,
        borderRadius: 75,
        resizeMode: "cover",
        marginTop: 40
    },

    header:{
        alignItems: 'center'
    },

    texto:{
        color: colors.textSecondary,
        fontFamily: "CormorantGaramond_600SemiBold",
        fontSize: 17,
        paddingBottom: 5
    },

    caja:{
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderWidth: 1,
        borderColor: colors.secondary,
        borderRadius: 10,
        marginTop: 40,
        marginBottom: 20
    },
    
    boton:{
        alignItems: 'center',
        marginTop: 'auto',
        padding: 30
    },
    switchContainer:{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    }
});