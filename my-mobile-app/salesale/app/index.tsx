import { Link } from "expo-router";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function WelcomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Билеты онлайн</Text>

      <Link href="/(tabs)/home" asChild>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Перейти к вкладкам</Text>
        </TouchableOpacity>
      </Link>
    </View>
  );
}
const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: "center", 
    alignItems: "center",
    backgroundColor: "#fff",
  },
  title: { 
    fontSize: 28, 
    fontWeight: "bold",
    marginBottom: 40,
  },
  button: { 
    backgroundColor: "#007AFF", 
    padding: 16,
    borderRadius: 8,
  },
  buttonText: { 
    color: "#fff", 
    fontSize: 18,
  },
});
