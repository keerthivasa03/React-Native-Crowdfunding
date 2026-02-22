import React from "react";
import { View, Text, TextInput, Image, TouchableOpacity } from "react-native";
import tw from "tailwind-react-native-classnames";
import { ChevronDown } from "lucide-react-native"; // Optional arrow icon
import { useNavigation } from "@react-navigation/native";

const PaymentOptions = () => {
  const navigation = useNavigation();
  return (
    <View style={tw`p-4 bg-white mt-14`}>
      <Text style={tw`text-lg font-semibold mb-2`}>Credit Card</Text>
      <TouchableOpacity
        onPress={() => {
          navigation.navigate("Card");
        }}
      >
        <View
          style={tw`border border-gray-300 rounded-xl p-3 flex-row justify-between items-center`}
        >
          <TextInput
            placeholder="Enter Card Number"
            style={tw`flex-1 text-blue-600`}
            keyboardType="numeric"
          />
          <Image
            source={require("../../assets/images/cardicons.png")}
            style={{ width: 90, height: 20, resizeMode: "contain" }}
          />
        </View>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => {
          navigation.navigate("Card");
        }}
      >
        <Text style={tw`text-lg font-semibold mt-6 mb-2`}>Debit/ATM Card</Text>
        <View
          style={tw`border border-gray-300 rounded-xl p-3 flex-row justify-between items-center`}
        >
          <TextInput
            placeholder="Enter Card Number"
            style={tw`flex-1 text-blue-600`}
            keyboardType="numeric"
          />
          <Image
            source={require("../../assets/images/cardicons.png")}
            style={{ width: 90, height: 20, resizeMode: "contain" }}
          />
        </View>
      </TouchableOpacity>
      <Text style={tw`text-lg font-semibold mt-6 mb-3`}>
        Pay by any UPI App
      </Text>
      <View style={tw`flex-row items-center`}>
        <View style={tw`items-center mr-6`}>
          <Image
            source={require("../../assets/images/gpay.png")}
            style={{ width: 40, height: 40 }}
          />
          <Text style={tw`text-xs mt-1`}>GPay</Text>
        </View>
        <View style={tw`border border-gray-300 rounded-xl p-3 flex-1`}>
          <TextInput
            placeholder="Enter UPI ID"
            style={tw`text-blue-600`}
            keyboardType="default"
          />
        </View>
      </View>
    </View>
  );
};

export default PaymentOptions;
