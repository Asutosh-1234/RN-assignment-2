import { useState } from "react";
import {  Pressable, StyleSheet, Switch, Text, TextInput, View } from "react-native";
import  { type Note } from "./notes";
import Search from './seacrh'
import View2 from "./view2";

interface NoteAddProps {
    theme: "light" | "dark";
    setTheme: (theme: "light" | "dark") => void;
}

export default function NoteAdd({ theme, setTheme }: NoteAddProps) {
    const [title, setTitle] = useState<string>("");
    const [content, setContent] = useState<string>("");
    const [createdAt, setCreatedAt] = useState<Date>(new Date());
    const [error, setError] = useState<string>("");
    const [searchQuery, setSearchQuery] = useState<string>("");

    const [notes, setNote] = useState<Note[]>([]);
    const [showView2, setShowView2] = useState<boolean>(false);

    const isDarkMode = theme === "dark";

    const handleAdd = () => {
        if (title === "" || content === "") {
            setError("Please fill all the fields");
            return;
        }
        setNote((prevNotes) => [...prevNotes, { title, content, createdAt }]);
        setTitle("");
        setContent("");
        setCreatedAt(new Date());
        setError("");
    };

    const filteredNotes = notes.filter((note) => 
        note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        note.content.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <View style={styles.formContainer}>
            <View style={styles.headerRow}>
                <Text style={[styles.headerTitle, isDarkMode ? styles.textDark : styles.textLight]}>
                    My Notes
                </Text>
                <View style={styles.themeToggle}>
                    <Text style={[styles.themeLabel, isDarkMode ? styles.textDark : styles.textLight]}>
                        {isDarkMode ? "🌙" : "☀️"}
                    </Text>
                    <Switch
                        trackColor={{ false: "#767577", true: "#BB86FC" }}
                        thumbColor={isDarkMode ? "#FFFFFF" : "#f4f3f4"}
                        onValueChange={() => setTheme(isDarkMode ? "light" : "dark")}
                        value={isDarkMode}
                    />
                </View>
            </View>

            {showView2 ? (
                <View2 
                    theme={theme} 
                    filteredNotes={filteredNotes} 
                    setNote={setNote} 
                    searchQuery={searchQuery} 
                    setSearchQuery={setSearchQuery} 
                />
            ) : (
                <View>
                    <TextInput
                        style={[styles.titleInput, isDarkMode ? styles.inputDark : styles.inputLight]}
                        placeholder="Title"
                        placeholderTextColor={isDarkMode ? "#A0A0A0" : "#666"}
                        onChangeText={setTitle}
                        value={title}
                    />
                    <TextInput
                        style={[styles.contentInput, isDarkMode ? styles.inputDark : styles.inputLight]}
                        placeholder="Write your note here..."
                        placeholderTextColor={isDarkMode ? "#A0A0A0" : "#666"}
                        multiline
                        numberOfLines={4}
                        onChangeText={setContent}
                        value={content}
                    />

                    {error ? <Text style={styles.errorText}>{error}</Text> : null}

                    <Pressable
                        style={({ pressed }) => [
                            styles.addButton,
                            pressed && styles.addButtonPressed,
                            !isDarkMode && styles.addButtonLight
                        ]}
                        onPress={handleAdd}
                    >
                        <Text style={[styles.addButtonText, !isDarkMode && styles.addButtonTextLight]}>Add Note</Text>
                    </Pressable>
                </View>
            )}

            <View style={[styles.divider, isDarkMode ? styles.dividerDark : styles.dividerLight]} />
            
            <Pressable
                style={({ pressed }) => [
                    styles.addButton,
                    pressed && styles.addButtonPressed,
                    !isDarkMode && styles.addButtonLight
                ]}
                onPress={() => setShowView2(!showView2)}
            >
                <Text style={[styles.addButtonText, !isDarkMode && styles.addButtonTextLight]}>
                    {showView2 ? "Back to Add Note" : "View My Notes"}
                </Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    formContainer: {
        flex: 1,
    },
    headerRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 24,
    },
    headerTitle: {
        fontSize: 32,
        fontWeight: "bold",
    },
    themeToggle: {
        flexDirection: "row",
        alignItems: "center",
    },
    themeLabel: {
        marginRight: 8,
        fontSize: 18,
    },
    textDark: {
        color: "#FFFFFF",
    },
    textLight: {
        color: "#121212",
    },
    textDarkSecondary: {
        color: "#A0A0A0",
    },
    textLightSecondary: {
        color: "#666",
    },
    titleInput: {
        borderRadius: 12,
        padding: 16,
        fontSize: 18,
        fontWeight: "600",
        marginBottom: 16,
        borderWidth: 1,
    },
    contentInput: {
        borderRadius: 12,
        padding: 16,
        fontSize: 16,
        marginBottom: 16,
        borderWidth: 1,
        textAlignVertical: "top",
        minHeight: 100,
    },
    inputDark: {
        backgroundColor: "#1E1E1E",
        borderColor: "#333",
        color: "#FFFFFF",
    },
    inputLight: {
        backgroundColor: "#FFFFFF",
        borderColor: "#DDD",
        color: "#121212",
    },
    addButton: {
        backgroundColor: "#BB86FC",
        borderRadius: 12,
        padding: 16,
        alignItems: "center",
        justifyContent: "center",
        shadowColor: "#BB86FC",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
    },
    addButtonLight: {
        backgroundColor: "#6200EE",
        shadowColor: "#6200EE",
    },
    addButtonPressed: {
        opacity: 0.8,
        transform: [{ scale: 0.98 }],
    },
    addButtonText: {
        color: "#000000",
        fontSize: 16,
        fontWeight: "bold",
    },
    addButtonTextLight: {
        color: "#FFFFFF",
    },
    errorText: {
        color: "#CF6679",
        fontSize: 14,
        marginBottom: 16,
        marginLeft: 4,
    },
    divider: {
        height: 1,
        marginVertical: 24,
    },
    dividerDark: {
        backgroundColor: "#333",
    },
    dividerLight: {
        backgroundColor: "#DDD",
    },
    listContent: {
        paddingBottom: 40,
    },
    emptyText: {
        textAlign: "center",
        marginTop: 40,
        fontSize: 16,
    },
});
