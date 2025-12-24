import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { CartProvider } from '../context/CartContext';
import { AuthProvider } from '../context/AuthContext';

export default function RootLayout() {
  return (
    <AuthProvider>
      <CartProvider>
        <Stack
          screenOptions={{
            headerStyle: {
              backgroundColor: "#007AFF",
            },
            headerTintColor: "#fff",
            headerTitleStyle: {
              fontWeight: "bold",
            },
            contentStyle: { backgroundColor: "#f5f5f5" },
          }}
        >
          <Stack.Screen 
            name="index" 
            options={{ 
              headerShown: false,
            }} 
          />
          <Stack.Screen 
            name="(tabs)" 
            options={{ 
              headerShown: false,
            }} 
          />
          <Stack.Screen 
            name="concert/[id]" 
            options={{ headerShown: false }} 
          />
          <Stack.Screen 
            name="cinema/[id]" 
            options={{ headerShown: false }} 
          />
          <Stack.Screen 
            name="AdminPanel" 
            options={{ 
              title: "Панель администратора",
              headerShown: false, // Можно false, если не нужен заголовок
            }} 
          />
        </Stack>
        <StatusBar style="light" />
      </CartProvider>
    </AuthProvider>
  );
}