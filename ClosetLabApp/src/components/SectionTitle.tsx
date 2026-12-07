import {StyleSheet, Text, View } from "react-native";
import { ThemeColors, useTheme } from "../contexts/ThemeContext";

type TitleTypes = "Titulo" | "Subtitulo" 
type Props = {
    text: string,
    tipo: TitleTypes
};

export default function Sectiontitle({text, tipo}: Props){
    const {colors} = useTheme();
        const styles = getStyles(tipo, colors);

    return(
        <View>
            <Text style={styles.title}>{text}</Text>
        </View>
    );
}

const getStyles = (tipo: TitleTypes, colors: ThemeColors) => 
    StyleSheet.create({
    title:{
        fontFamily: 'PirataOne_400Regular',
        fontSize: tipo==='Titulo' ? 60 : 25,
        color: tipo==='Titulo' ? colors.title : colors.titleSecondary, 
        textAlign: "center"
    }
    });