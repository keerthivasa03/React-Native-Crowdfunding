import { View, Text, TouchableOpacity } from "react-native";
import React, { useEffect, useState } from "react";
import tw from "tailwind-react-native-classnames";
import { FontAwesome5 } from "@expo/vector-icons";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../config/firebase";
import { TabActions, useNavigation } from "@react-navigation/native";

const AppCategories = () => {
  const [categories, setCategories] = useState([]);
  const navigation = useNavigation();
  useEffect(() => {
    const getAppCategories = async () => {
      try {
        const snapshot = await getDocs(collection(db, "AppCategories"));
        const categoriesData = snapshot.docs.map((doc) => ({
          id: doc.id,
          title: doc.data().title,
          icon: doc.data().icon,
        }));
        setCategories(categoriesData);
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };

    getAppCategories();
  }, []);

  const nav = () => {
    if (categories.title === "Fundraising") {
      const jumpToAction = TabActions.jumpTo("CreateFundraiser");
      navigation.dispatch(jumpToAction);
    }
  };
  return (
    <View style={tw.style("flex-row justify-around  rounded-lg mb-6 -mt-9")}>
      {categories.map((item) => (
        <TouchableOpacity
          onPress={() => nav}
          key={item.id}
          style={tw.style("items-center")}
        >
          <View
            style={tw.style(
              "w-16 h-16 rounded-full flex items-center justify-center",
              { backgroundColor: "#F97316" }
            )}
          >
            {item.title === "Charity" || item.title === "Account" ? (
              <MaterialCommunityIcons
                name={item.icon}
                size={26}
                color="white"
              />
            ) : (
              <FontAwesome5 name={item.icon} size={26} color="white" />
            )}
          </View>
          <Text style={tw.style("text-white text-sm mt-2 font-medium")}>
            {item.title}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

export default AppCategories;
