import {View, Text, StyleSheet} from "react-native";
import {Link} from "expo-router";
import {useTheme} from "@react-navigation/native";
import {GestureHandlerRootView} from "react-native-gesture-handler";

export default function HomeScreen() {
    const {colors} = useTheme();

    return (
        <View style={[styles.container, {backgroundColor: colors.background}]}>
            <Text style={[styles.title, {color: colors.text}]}>Главная</Text>
            <Link
                href="/todo"
                style={{color: colors.primary, fontSize: 16, marginTop: 12}}
            >
                Перейти к To-Do
            </Link>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {flex: 1, alignItems: "center", justifyContent: "center"},
    title: {fontSize: 20},
});