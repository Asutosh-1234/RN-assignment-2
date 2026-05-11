import * as React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export interface Note {
    title: String,
    content: String,
    createdAt: Date,
}

export default function Notes({ 
    note, 
    setNote, 
    theme 
}: { 
    note: Note, 
    setNote: React.Dispatch<React.SetStateAction<Note[]>>,
    theme: "light" | "dark"
}) {
    const isDarkMode = theme === "dark";

    const handleDelete = (createdAt: Date) => {
        setNote((prevNotes) => prevNotes.filter((note) => note.createdAt !== createdAt));
    }

    return (
        <View style={[styles.card, isDarkMode ? styles.cardDark : styles.cardLight]}>
            <View style={styles.header}>
                <Text style={[styles.title, isDarkMode ? styles.textDark : styles.textLight]}>{note.title}</Text>
                <Pressable 
                    onPress={() => handleDelete(note.createdAt)}
                    style={({ pressed }) => [
                        styles.deleteButton,
                        pressed && styles.deleteButtonPressed
                    ]}
                >
                    <Text style={styles.deleteText}>Delete</Text>
                </Pressable>
            </View>
            <Text style={[styles.content, isDarkMode ? styles.textDarkSecondary : styles.textLightSecondary]}>
                {note.content}
            </Text>
            <View style={[styles.footer, isDarkMode ? styles.footerDark : styles.footerLight]}>
                <Text style={[styles.date, isDarkMode ? styles.textDarkDimmed : styles.textLightDimmed]}>
                    {note.createdAt.toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                </Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        borderRadius: 16,
        padding: 20,
        marginBottom: 16,
        borderWidth: 1,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 3,
    },
    cardDark: {
        backgroundColor: "#1E1E1E",
        borderColor: "#333",
    },
    cardLight: {
        backgroundColor: "#FFFFFF",
        borderColor: "#DDD",
    },
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "flex-start",
        marginBottom: 12,
    },
    title: {
        fontSize: 20,
        fontWeight: "bold",
        flex: 1,
        marginRight: 12,
    },
    textDark: {
        color: "#FFFFFF",
    },
    textLight: {
        color: "#121212",
    },
    content: {
        fontSize: 16,
        lineHeight: 22,
        marginBottom: 16,
    },
    textDarkSecondary: {
        color: "#E0E0E0",
    },
    textLightSecondary: {
        color: "#444",
    },
    footer: {
        borderTopWidth: 1,
        paddingTop: 12,
    },
    footerDark: {
        borderTopColor: "#333",
    },
    footerLight: {
        borderTopColor: "#EEE",
    },
    date: {
        fontSize: 12,
        fontWeight: "500",
    },
    textDarkDimmed: {
        color: "#A0A0A0",
    },
    textLightDimmed: {
        color: "#888",
    },
    deleteButton: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 8,
        backgroundColor: "rgba(207, 102, 121, 0.1)",
        borderWidth: 1,
        borderColor: "rgba(207, 102, 121, 0.3)",
    },
    deleteButtonPressed: {
        backgroundColor: "rgba(207, 102, 121, 0.2)",
    },
    deleteText: {
        color: "#CF6679",
        fontSize: 12,
        fontWeight: "bold",
    },
});