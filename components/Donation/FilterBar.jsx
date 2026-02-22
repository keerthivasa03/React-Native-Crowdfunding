import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import React, { useState } from "react";
import tw from "tailwind-react-native-classnames";

const categories = [
  "All",
  "Medical",
  "Education",
  "SocialRelief",
  "Other",
  "Resource",
  "Appointment",
];

const FilterBar = ({ selectedCategory, setSelectedCategory }) => {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={tw.style("flex-row px-2 mb-4")}
    >
      {categories.map((category) => (
        <TouchableOpacity
          key={category}
          onPress={() => setSelectedCategory(category)}
          style={[
            tw.style("px-4 py-1 mr-2 rounded-full"),
            selectedCategory === category
              ? { backgroundColor: "#F97316" }
              : tw.style("bg-gray-300"),
            { minWidth: 80, height: 36, justifyContent: "center" },
          ]}
        >
          <Text
            style={[
              tw.style("font-semibold text-center"),
              selectedCategory === category
                ? tw.style("text-white")
                : tw.style("text-black"),
            ]}
          >
            {category}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
};

export default FilterBar;
