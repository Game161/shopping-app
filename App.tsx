import "./global.css";
import React from "react"; // อย่าลืม import React
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import MainPage from "./pages/MainPage";
import ProductDetail from "./pages/ProductDetail";
import ShoppingCart from "./pages/ShoppingCart";
import UserProfile from "./pages/UserProfile"

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// 2. แยก Stack ออกมาเป็น Component เพื่อประสิทธิภาพที่ดีกว่า
function HomeStackScreen() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: "#3b82f6" },
        headerTintColor: "#fff",
        headerTitleStyle: { fontWeight: "bold" },
      }}
    >
      <Stack.Screen name="Home" component={MainPage} />
      <Stack.Screen name="Detail" component={ProductDetail} />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          tabBarActiveTintColor: "#3b82f6",
          tabBarInactiveTintColor: "#9ca3af",
          tabBarStyle: {
            backgroundColor: "#fff",
            borderTopWidth: 1,
            borderTopColor: "#e5e7eb",
            height: 60,
            paddingBottom: 8,
            paddingTop: 8,
          },
        }}
      >
        
        <Tab.Screen
          name="Home"
          component={HomeStackScreen}
          options={{
            title: "Home", 
            headerShown: false, 
            tabBarIcon: ({ color, size }) => (
             
              <span style={{ fontSize: size, color }}>🏠</span>
            ),
          }}
        />
        <Tab.Screen
          name="Cart"
          component={ShoppingCart}
          options={{
            title: "Cart", 
            headerTitle: "Cart",
            tabBarIcon: ({ color, size }) => (
            
              <span style={{ fontSize: size, color }}>🛒</span>
            ),
          }}
        />
        <Tab.Screen
          name="Profile"
          component={UserProfile}
          options={{
            title: "Profile", 
            headerTitle: "Profile",
            tabBarIcon: ({ color, size }) => (
              <span style={{ fontSize: size, color }}>🙍🏻‍♂️</span>
            ),
          }}
        />

     
      </Tab.Navigator>
    </NavigationContainer>
  );
}
