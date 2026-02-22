import { View, Text } from "react-native";
import React from "react";
import tw from "tailwind-react-native-classnames";

const DonationProgressBar = ({ item }) => {
  return (
    <View>
      <Text style={tw.style("text-white text-lg mt-4 font-bold")}>
        {item.fundraiserName}
      </Text>
      <View style={tw.style("flex-row justify-between mt-3")}>
        <Text style={tw.style("text-gray-300 text-sm")}>
          ₹ {item.collectedAmount}
        </Text>
        <Text style={tw.style("text-gray-300 text-sm")}>
          Goal: ₹ {item.amount}
        </Text>
      </View>
      <View style={tw.style("mt-2 bg-gray-700 h-2 w-full rounded-full")}>
        <View
          style={tw.style("h-2 rounded-full", {
            backgroundColor: "#F97316",
            width: `${item.percentage}%`,
          })}
        />
      </View>
      <View style={tw.style("flex-row justify-between mt-1")}>
        <Text style={tw.style("text-gray-400 text-sm")}>
          {item.Days} Days Left
        </Text>
        <Text style={tw.style("text-gray-300 text-sm")}>
          {item.percentage}% Donated
        </Text>
      </View>
    </View>
  );
};

export default DonationProgressBar;
