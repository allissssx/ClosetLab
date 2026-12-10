
import { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, FlatList } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { ThemeColors, useTheme } from "../contexts/ThemeContext";
import { i18n, useLanguage } from "../contexts/LanguageContext";
import { opacity } from "react-native-reanimated/lib/typescript/Colors";

type DropdownOption = {
    label: string;
    value: string;
};

type Props = {
    options: DropdownOption[];
    value: string;
    onSelect: (value: string) => void;
    placeholder: string;
    obligatorio?: boolean;
};

export default function CustomDropdown({options, value, onSelect, placeholder, obligatorio = false}: Props) {
    const { colors } = useTheme();
    const { language } = useLanguage();
    const [open, setOpen] = useState(false);
    const styles = getStyles(colors);
    const selectedOption = options.find(
        option => option.value === value
    );

    return (
        <View style={styles.wrapper}>
            <TouchableOpacity
                style={styles.inputContainer}
                onPress={() => setOpen(!open)}
                activeOpacity={0.8}>
                <Text style={[styles.input, !selectedOption && styles.placeholder]}>
                    {selectedOption ? selectedOption.label : placeholder}
                </Text>

                <MaterialIcons
                    name={open ? "keyboard-arrow-up" : "keyboard-arrow-down"}
                    size={24}
                    color={colors.text}
                />
            </TouchableOpacity>

            {open && (
                <View style={styles.dropdown}>
                    <FlatList
                        data={options}
                        keyExtractor={item => item.value}
                        nestedScrollEnabled
                        keyboardShouldPersistTaps="handled"
                        renderItem={({ item }) => (
                            <TouchableOpacity style={[styles.option, value === item.value && styles.selectedOption]}
                                onPress={() => {
                                    onSelect(item.value);
                                    setOpen(false);
                                }}
                            >
                                <Text style={styles.optionText}>{item.label} </Text>
                            </TouchableOpacity>
                        )}
                    />
                </View>
            )}

            {obligatorio && (
                <Text style={styles.required}>
                    {i18n.t("required")}
                </Text>
            )}
        </View>
    );
}

const getStyles = (colors: ThemeColors) =>
    StyleSheet.create({
        wrapper: {
            margin: 5,
            alignSelf: "center",
            width: "100%",
            zIndex: 10
        },
        inputContainer: {
            backgroundColor: colors.input,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            paddingVertical: 10,
            width: "97%",
            borderColor: "white",
            borderWidth: 1,
            borderRadius: 8,
            paddingHorizontal: 14
        },
        input: {
            flex: 1,
            fontSize: 15,
            color: colors.text,
            textAlign: "left",
            fontFamily: "CormorantGaramond_400Regular"
        },
        placeholder: {
            color: colors.secondary
        },
        dropdown: {
            backgroundColor: colors.background,
            borderRadius: 8,
            borderWidth: 1,
            borderColor: colors.input,
            marginTop: 4,
            maxHeight: 180,
            overflow: "hidden"
        },
        option: {
            paddingVertical: 10,
            paddingHorizontal: 14
        },
        selectedOption: {
            backgroundColor: colors.input
        },
        optionText: {
            color: colors.text,
            fontSize: 15,
            fontFamily: "CormorantGaramond_400Regular"
        },
        required: {
            color: colors.text,
            fontFamily: "CormorantGaramond_600SemiBold",
            marginLeft: 'auto'
        }
    });
