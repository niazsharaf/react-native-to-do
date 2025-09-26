import {useState} from "react";
import {View, Text, TextInput, StyleSheet, TouchableOpacity} from "react-native";
import {useTheme} from "@react-navigation/native";
import DraggableFlatList, {RenderItemParams, ScaleDecorator} from "react-native-draggable-flatlist";
import {FontAwesome} from '@expo/vector-icons';
import {SafeAreaView} from "react-native-safe-area-context";

type Item = {
    key: string;
    label: string;
};

export default function TodoScreen() {
    const {colors} = useTheme();
    const [text, setText] = useState("");
    const [todos, setTodos] = useState<{ key: string; label: string }[]>([]);
    const [expandedKeys, setExpandedKeys] = useState<Set<string>>(new Set());

    const toggleExpand = (key: string) => {
        setExpandedKeys(prev => {
            const copy = new Set(prev);
            if (copy.has(key)) copy.delete(key);
            else copy.add(key);
            return copy;
        });
    };

    const addTodo = () => {
        if (!text.trim()) return;

        const key = String(Date.now());

        const newTodo = {key, label: text.trim()};
        setTodos((prev) => [newTodo, ...prev]);
        setText("");
    };

    const deleteToDo = (deleteItem: Item) => {
        setTodos((prev) => prev.filter(el => el.key !== deleteItem.key));
    };


    const renderItem = ({item, drag, isActive}: RenderItemParams<Item>) => {
        const expanded = expandedKeys.has(item.key);

        return (
            <TouchableOpacity
                onLongPress={drag}
                onPress={() => toggleExpand(item.key)}
                disabled={isActive}
                style={[styles.todoContainer]}
            >
                <View style={styles.todoContainerItem}>
                    <Text
                        style={[styles.todoItem]}
                        numberOfLines={expanded ? undefined : 1}
                        ellipsizeMode="tail"
                    >{item.label}</Text>
                    <TouchableOpacity
                        style={[styles.buttonSecondary, {
                            position: "absolute",
                            right: -5,
                            bottom: -10
                        }]}
                        onPress={() => deleteToDo(item)}>
                        <Text style={[styles.buttonText]}>
                            <FontAwesome name="trash" size={18} color="white"/>
                        </Text>
                    </TouchableOpacity>
                </View>
            </TouchableOpacity>
        );
    };

    return (
        <SafeAreaView style={{flex: 1, backgroundColor: colors.background}}>
            <View style={[styles.container, {backgroundColor: colors.background}]}>
                <Text style={[styles.title, {color: colors.text}]}>To-Do List</Text>

                <View style={styles.inputRow}>
                    <TextInput
                        style={[styles.input, {borderColor: colors.border}]}
                        placeholder="Мне нужно сделать..."
                        placeholderTextColor={"white"}
                        value={text}
                        onChangeText={setText}
                    />
                    <TouchableOpacity style={styles.buttonPrimary} onPress={addTodo}>
                        <Text style={[styles.buttonText]}>Добавить</Text>
                    </TouchableOpacity>
                </View>

                <DraggableFlatList
                    data={todos}
                    onDragEnd={({data}) => setTodos(data)}
                    keyExtractor={(item) => item.key}
                    renderItem={renderItem}
                />
            </View>
        </SafeAreaView>
    );
}

// @ts-ignore
const styles = StyleSheet.create({
    container: {flex: 1, padding: 20},
    title: {fontSize: 24, fontWeight: "bold", marginBottom: 16},
    inputRow: {flexDirection: "row", marginBottom: 16},
    input: {
        borderWidth: 1,
        flex: 1,
        color: "white",
        padding: 8,
        marginRight: 8,
        borderRadius: 6,
        fontSize: 16
    },

    todoContainer: {
        padding: 12,
        borderRadius: 6,
        borderWidth: 1,
        borderColor: "rgba(204,204,204,0.29)",
        marginBottom: 10,
    },
    todoContainerItem: {
        flexDirection: "row",
        alignItems: "center",
    },
    todoItem: {
        color: "white",
        width: "90%"
    },

    buttonPrimary: {
        backgroundColor: "rgb(0,121,243)",
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderRadius: 8,
        justifyContent: "center",
        alignItems: "center",
    },

    buttonSecondary: {
        backgroundColor: "rgba(58,58,58,0.8)",
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderRadius: 8,
        justifyContent: "center",
        alignItems: "center",
        marginLeft: 8,
    },

    buttonText: {color: "white", maxWidth: 150, textOverflow: "ellipsis", fontSize: 14, fontWeight: "500"},
});