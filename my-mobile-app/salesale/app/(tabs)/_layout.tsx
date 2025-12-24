import { Tabs } from "expo-router";
import { useResponsive } from "../../hooks/useResponsive";
import AntDesign from '@expo/vector-icons/AntDesign';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import Feather from '@expo/vector-icons/Feather';

export default function TabsLayout() {
  const { isDesktop } = useResponsive();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          display: isDesktop ? "none" : "flex",
        },
        tabBarActiveTintColor: "#007AFF",
        tabBarInactiveTintColor: "#8E8E93",
      }}
    >
      <Tabs.Screen 
        name="home" 
        options={{ 
          title: "Главная",
          tabBarIcon: ({ color, size }) => (
            <AntDesign name="home" size={size} color={color} />
          ),
        }} 
      />
      <Tabs.Screen 
        name="cinema" 
        options={{ 
          title: "Кино",
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="popcorn" size={size} color={color} />
          ),
        }} 
      />
      <Tabs.Screen 
        name="concert" 
        options={{ 
          title: "Концерты",
          tabBarIcon: ({ color, size }) => (
            <Feather name="music" size={size} color={color} />
          ),
        }} 
      />
      <Tabs.Screen 
        name="cart" 
        options={{ 
          title: "Корзина",
          tabBarIcon: ({ color, size }) => (
            <Feather name="shopping-cart" size={size} color={color} />
          ),
        }} 
      />
      <Tabs.Screen 
        name="LoginPage" 
        options={{ 
          title: "Войти",
          tabBarIcon: ({ color, size }) => (
            <Feather name="log-in" size={size} color={color} />
          ),
        }} 
      />
    </Tabs>
  );
}