import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { FontAwesome5 } from "@expo/vector-icons";

import HomeScreen from "../Home/HomeScreen";
import DonationScreen from "../Donation/DonationScreen";
import FundraiserScreen from "../Fundraiser/FundraiserScreen";
import ProfileScreen from "../Profile/ProfileScreen";

const Tab = createBottomTabNavigator();

function TabBottom() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          const icons = {
            Home: "home",
            Donation: "list",
            CreateFundraiser: "hand-holding-usd",
            Account: "user",
          };
          return (
            <FontAwesome5 name={icons[route.name]} size={size} color={color} />
          );
        },
        headerShown: false,
        tabBarActiveTintColor: "#F97316",
        tabBarInactiveTintColor: "#8e8e8e",
        tabBarStyle: {
          backgroundColor: "white",
          borderRadius: 40,
          position: "absolute",
          height: 60,
          padding: 20,
          marginBottom: 30,
          marginHorizontal: 40,
          display: route.name === "CreateFundraiser" ? "none" : "flex",
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Donation" component={DonationScreen} />
      <Tab.Screen name="CreateFundraiser" component={FundraiserScreen} />
      <Tab.Screen name="Account" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

export default TabBottom;
