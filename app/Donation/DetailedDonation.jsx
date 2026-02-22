import { View, Text, ScrollView } from "react-native";
import React from "react";
import DonationDetails from "../../components/Donation/DonationDetails";
import tw from "tailwind-react-native-classnames";

const DetailedDonation = () => {
  return (
    <ScrollView
      style={tw.style("flex-1 bg-black")}
      contentContainerStyle={{ paddingBottom: 100 }}
    >
      <DonationDetails />
    </ScrollView>
  );
};

export default DetailedDonation;
