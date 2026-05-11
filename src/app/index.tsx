import { useState } from "react";
import { View, StyleSheet } from "react-native";
import NoteAdd from "./components/noteAdd";

export default function Index() {
  const [theme, setTheme] = useState<"light" | "dark">("dark");

  return (
    <View style={[
      styles.container, 
      { backgroundColor: theme === "dark" ? "#121212" : "#F5F5F5" }
    ]}>
      <NoteAdd theme={theme} setTheme={setTheme} />

      
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
    paddingTop: 60,
    paddingHorizontal: 20,
  },
});
