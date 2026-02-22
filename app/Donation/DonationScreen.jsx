import { View, FlatList } from "react-native";
import React, { useState } from "react";
import Search_Bar from "../../components/Home/Search_Bar";
import tw from "tailwind-react-native-classnames";
import FilterBar from "../../components/Donation/FilterBar";
import DonationList from "../../components/Donation/DonationList";

const DonationScreen = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  return (
    <View style={tw.style("flex-1 bg-black px-4 pt-5")}>
      <FlatList
        contentContainerStyle={{ paddingBottom: 150 }}
        ListHeaderComponent={
          <>
            <Search_Bar />
            <FilterBar
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
            />
            <DonationList selectedCategory={selectedCategory} />
          </>
        }
      />
    </View>
  );
};

export default DonationScreen;
