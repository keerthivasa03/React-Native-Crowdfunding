import { View, TextInput, TouchableOpacity } from "react-native";
import React from "react";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import tw from "tailwind-react-native-classnames";

const Search_Bar = () => {
  return (
    <View style={tw.style("flex-1 flex-row items-center mb-6")}>
      <View
        style={tw.style(
          "flex-row bg-gray-800 rounded-xl px-4 py-2 flex-1 items-center"
        )}
      >
        <Ionicons
          name="search"
          size={24}
          color="white"
          style={tw.style("mr-2")}
        />
        <TextInput
          style={tw.style("text-white flex-1")}
          placeholder="Search"
          placeholderTextColor="#9CA3AF"
        />
      </View>
      <TouchableOpacity style={tw.style("ml-4")}>
        <MaterialIcons name="notifications" size={28} color="white" />
      </TouchableOpacity>
    </View>
  );
};

export default Search_Bar;
