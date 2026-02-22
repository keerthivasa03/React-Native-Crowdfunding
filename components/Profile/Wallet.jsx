import { View, Text, TouchableOpacity } from "react-native";
import React from "react";
import Icon from "react-native-vector-icons/Ionicons";
import tw from "tailwind-react-native-classnames";
import { useAuth } from "../../hooks/useAuth";

const Wallet = () => {
  const { logout } = useAuth();
  return (
    <View style={tw.style("bg-gray-900 p-4 rounded-lg mt-5")}>
      <Text style={tw.style("text-white text-lg font-semibold")}>
        My Wallet
      </Text>
      <View style={tw.style("flex-row justify-between items-center mt-2")}>
        <View>
          <Text style={tw.style("text-gray-400 text-sm")}>Current Balance</Text>
          <Text style={tw.style("text-white text-2xl font-bold")}>₹ 0</Text>
          <Text style={tw.style("text-gray-400 text-sm mt-1")}>
            Recent Deposit
          </Text>
          <Text style={tw.style("text-white text-lg")}>₹ 00.00</Text>
        </View>
        <TouchableOpacity
          onPress={() => {
            logout();
          }}
        >
          <Icon name="wallet" size={30} color="white" />
        </TouchableOpacity>
      </View>
      <TouchableOpacity
        style={tw.style("py-2 rounded-lg mt-4", {
          backgroundColor: "#F97316",
        })}
        activeOpacity={0.7}
      >
        <Text style={tw.style("text-white text-center font-bold")}>
          Deposit
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default Wallet;
