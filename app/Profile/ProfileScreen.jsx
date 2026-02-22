import React from "react";
import { View, Text, Image, TouchableOpacity, ScrollView } from "react-native";
import tw from "tailwind-react-native-classnames";
import HeaderProfile from "../../components/Profile/HeaderProfile";
import Wallet from "../../components/Profile/Wallet";
import MyCampaign from "../../components/Profile/MyCampaign";
const ProfileScreen = () => {
  return (
    <ScrollView style={tw.style("flex-1 bg-black p-5")}>
      <HeaderProfile />
      <Wallet />
      <MyCampaign />
    </ScrollView>
  );
};

export default ProfileScreen;
