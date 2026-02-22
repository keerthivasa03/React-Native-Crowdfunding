import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { useFonts } from "expo-font";
import { AuthProvider } from "../hooks/useAuth";
import TabBottom from "./Tabs/TabBottom";
import Navigator from "./Navigation/navigator";
function RootLayout() {
  useFonts({
    bold: require("../assets/fonts/Montserrat-Bold.ttf"),
    regular: require("../assets/fonts/Lato-Regular.ttf"),
  });

  return (
    <AuthProvider>
      <Navigator />
    </AuthProvider>
  );
}
export default RootLayout;
