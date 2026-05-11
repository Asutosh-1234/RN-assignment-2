import { TextInput, View, Pressable, StyleSheet, Text } from "react-native";

interface SearchProps {
    searchQuery: string;
    setSearchQuery: (query: string) => void;
    theme: "light" | "dark";
}

export default function Search({ searchQuery, setSearchQuery, theme }: SearchProps) {
    const isDarkMode = theme === "dark";

    return (
        <View style={styles.container}>
            <TextInput
                style={[styles.searchInput, isDarkMode ? styles.inputDark : styles.inputLight]}
                placeholder="Search notes..."
                placeholderTextColor={isDarkMode ? "#A0A0A0" : "#666"}
                onChangeText={setSearchQuery}
                value={searchQuery}
            />
            {searchQuery.length > 0 && (
                <Pressable
                    style={styles.clearButton}
                    onPress={() => setSearchQuery("")}
                >
                    <Text style={[styles.clearText, isDarkMode ? styles.textDark : styles.textLight]}>Clear</Text>
                </Pressable>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginBottom: 16,
        position: 'relative',
    },
    searchInput: {
        borderRadius: 12,
        padding: 16,
        paddingRight: 60,
        fontSize: 18,
        fontWeight: "600",
        borderWidth: 1,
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
    clearButton: {
        position: 'absolute',
        right: 16,
        top: 18,
    },
    clearText: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#BB86FC',
    },
    textDark: {
        color: "#BB86FC",
    },
    textLight: {
        color: "#6200EE",
    },
});