import { View, Text, Pressable, ScrollView } from "react-native";
import React from "react";
import { useAuth } from "../../hooks/useAuth";
import tw from "tailwind-react-native-classnames";
import Search_Bar from "../../components/Home/Search_Bar";
import FundraisersBanner from "../../components/Home/FundraisersBanner";
import AppCategories from "../../components/Home/AppCategories";
import FundraiserList from "../../components/Home/FundraiserList";
import DonationCategories from "../../components/Home/donationCategories";
const HomeScreen = () => {
  const { logout } = useAuth();
  return (
    <ScrollView
      style={tw.style("flex-1 p-5", { backgroundColor: "#121212" })}
      contentContainerStyle={{ paddingBottom: 100 }}
    >
      <Search_Bar />
      <FundraisersBanner />
      <AppCategories />
      <FundraiserList />
      <DonationCategories />
    </ScrollView>
  );
};

export default HomeScreen;
