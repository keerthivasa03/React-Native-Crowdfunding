import { View, Text, TouchableOpacity } from "react-native";
import React, { useEffect, useState } from "react";
import { MaterialIcons, FontAwesome5 } from "@expo/vector-icons";
import { collection, doc, getDocs } from "firebase/firestore";
import { db } from "../../config/firebase";
import tw from "tailwind-react-native-classnames";

const DonationCategories = () => {
  const [donationCategories, setdonationCategories] = useState([]);
  useEffect(() => {
    const getdonationCategories = async () => {
      try {
        const snapshot = await getDocs(collection(db, "DonationCategories"));
        const categories = snapshot.docs.map((doc) => ({
          id: doc.id,
          title: doc.data().title,
          icon: doc.data().icon,
        }));
        setdonationCategories(categories);
      } catch (error) {
        console.error("Error fetching donation Categories:", error);
      }
    };

    getdonationCategories();
  }, []);

  return (
    <View style={tw.style("mt-10 pb-10 bg-gray-800 p-4 rounded-lg")}>
      <Text
        style={tw.style("text-white text-lg font-semibold mb-3 text-center")}
      >
        Donation Categories
      </Text>
      <View style={tw.style("flex-row justify-around")}>
        {donationCategories.map((item) => (
          <TouchableOpacity key={item.id} style={tw.style("items-center")}>
            <View
              style={tw.style(
                "w-20 h-20 rounded-lg border border-gray-600 flex items-center justify-center"
              )}
            >
              {item.title === "Start Up" ? (
                <MaterialIcons name="business" size={34} color="white" />
              ) : (
                <FontAwesome5 name={item.icon} size={30} color="white" />
              )}
            </View>
            <Text style={tw.style("text-white text-sm mt-2 font-medium")}>
              {item.title}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

export default DonationCategories;
