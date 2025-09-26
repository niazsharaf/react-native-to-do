import {DarkTheme, DefaultTheme, ThemeProvider} from '@react-navigation/native';
import {Stack} from 'expo-router';
import {StatusBar} from 'expo-status-bar';
import 'react-native-reanimated';

import {useColorScheme} from '@/hooks/use-color-scheme';
import {GestureHandlerRootView} from "react-native-gesture-handler";

export const unstable_settings = {
    anchor: '(tabs)',
};

export default function RootLayout() {
    const colorScheme = useColorScheme();

    const baseTheme = colorScheme === "dark" ? DarkTheme : DefaultTheme;

    const customTheme = {
        ...baseTheme,
        colors: {
            ...baseTheme.colors,
            color: "white",
            background: "#131313",
            primary: "#1E90FF",
            text: "white"
        },
    };

    return (
        <GestureHandlerRootView style={{flex: 1}}>
            <ThemeProvider value={customTheme}>
                <Stack>
                    <Stack.Screen name="todo" options={{headerShown: false}}/>
                </Stack>
                <StatusBar style="auto"/>
            </ThemeProvider>
        </GestureHandlerRootView>
    );
}
