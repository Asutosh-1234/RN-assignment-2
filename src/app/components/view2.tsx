import { Dispatch, SetStateAction } from "react";
import { FlatList, StyleSheet, Text } from "react-native";
import Notes, { type Note } from "./notes";
import Search from "./seacrh";

interface View2Props {
    theme: "light" | "dark";
    filteredNotes: Note[];
    setNote: Dispatch<SetStateAction<Note[]>>;
    searchQuery: string;
    setSearchQuery: (searchQuery: string) => void;
}

export default function View2({ theme, filteredNotes, setNote, searchQuery, setSearchQuery }: View2Props) {
    const isDarkMode = theme === "dark";

    return (
        <>
            <Search searchQuery={searchQuery} setSearchQuery={setSearchQuery} theme={theme} />
            <FlatList
                data={filteredNotes}
                renderItem={({ item }) => <Notes note={item} setNote={setNote} theme={theme} />}
                keyExtractor={(item) => item.createdAt.toISOString()}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
                ListEmptyComponent={
                    <Text style={[styles.emptyText, isDarkMode ? styles.textDarkSecondary : styles.textLightSecondary]}>
                        {searchQuery ? "No matching notes found" : "No notes yet. Add one above!"}
                    </Text>
                }
            />
        </>
    );
}

const styles = StyleSheet.create({
    listContent: {
        paddingBottom: 40,
    },
    emptyText: {
        textAlign: "center",
        marginTop: 40,
        fontSize: 16,
    },
    textDarkSecondary: {
        color: "#A0A0A0",
    },
    textLightSecondary: {
        color: "#666",
    },
});

