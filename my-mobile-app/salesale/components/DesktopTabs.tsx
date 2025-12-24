import { View, TouchableOpacity, Text, StyleSheet } from "react-native";
import { useRouter, usePathname } from "expo-router";
import { useAuth } from "../context/AuthContext";

const tabs = [
  { name: "home", label: "Главная" },
  { name: "cinema", label: "Кино" },
  { name: "concert", label: "Концерты" },
  { name: "cart", label: "Корзина" },
];

export default function DesktopTabs() {
  const router = useRouter();
  const pathname = usePathname();
  const { isAuthenticated, role } = useAuth();

  return (
    <View style={styles.container}>
      <View style={styles.tabs}>
        {tabs.map(tab => {
          const isActive = pathname === `/(tabs)/${tab.name}`;

          return (
            <TouchableOpacity
              key={tab.name}
              style={[styles.tab, isActive && styles.activeTab]}
              onPress={() => router.push(`/(tabs)/${tab.name}`)}
            >
              <Text style={[styles.tabText, isActive && styles.activeTabText]}>
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}

        {!isAuthenticated && (
          <TouchableOpacity
            style={styles.tab}
            onPress={() => router.push('/LoginPage')}
          >
            <Text style={styles.tabText}>Вход</Text>
          </TouchableOpacity>
        )}

        {role === 'admin' && (
          <TouchableOpacity
            style={[
              styles.tab,
              pathname === '/AdminPanel' && styles.activeTab,
            ]}
            onPress={() => router.push('/AdminPanel')}
          >
            <Text
              style={[
                styles.tabText,
                pathname === '/AdminPanel' && styles.activeTabText,
              ]}
            >
              Создать мероприятие
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 69.513,
    backgroundColor: "#000000",
    borderBottomColor: "#ffffffff",
    justifyContent: "center",
    alignItems: "center",
  },
  tabs: {
    fontFamily: 'Arial',
    gap: 20,
    flexDirection: "row",
  },
  tab: {
    width: 140,
    justifyContent: "center",
    alignItems: "center",
    borderBottomColor: "transparent",
  },
  activeTab: {
    borderBottomColor: "#007AFF",
  },
  tabText: {
    fontSize: 17,
    color: "#ffffffff",
  },
  activeTabText: {
    color: "#007AFF",
    fontWeight: "600",
  },
});