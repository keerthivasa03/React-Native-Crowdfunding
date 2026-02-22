import { View, Text, TouchableOpacity, Image, ScrollView } from "react-native";
import React, { useEffect, useState, useCallback } from "react";
import tw from "tailwind-react-native-classnames";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../../config/firebase";
import { useNavigation, useFocusEffect } from "@react-navigation/native";
import DonationProgressBar from "./DonationProgressBar";

const FundraiserList = () => {
  const [fundraiserList, setFundraiserList] = useState([]);
  const navigation = useNavigation();

  const getFundraiserList = useCallback(async () => {
    try {
      const q = query(
        collection(db, "Fundraisers"),
        where("status", "==", "approved")
      );
      const snapshot = await getDocs(q);

      if (!snapshot.empty) {
        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setFundraiserList(data);
      } else {
        setFundraiserList([]);
      }
    } catch (error) {
      console.error("Error fetching fundraisers:", error);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      getFundraiserList();
    }, [getFundraiserList])
  );

  return (
    <View style={tw.style("my-6 px-4")}>
      <View style={tw.style("flex-row justify-between items-center mb-3")}>
        <Text style={tw.style("text-white text-xl font-bold")}>
          Urgent Fundraising
        </Text>
        <TouchableOpacity onPress={() => navigation.navigate("Donation")}>
          <Text style={tw.style("text-sm", { color: "orange" })}>See All</Text>
        </TouchableOpacity>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {fundraiserList.length > 0 ? (
          fundraiserList.map((item) => (
            <TouchableOpacity
              key={item.id}
              onPress={() => {
                navigation.navigate("DonationDetails", {
                  donationDetails: item,
                });
              }}
              style={tw.style("p-4 rounded-xl mr-4 w-60 bg-gray-800")}
            >
              <View style={tw.style("relative")}>
                <Image
                  source={
                    item.CoverimageUrl
                      ? { uri: item.CoverimageUrl }
                      : require("../../assets/images/demo.jpg")
                  }
                  style={tw.style("w-full h-32 rounded-lg")}
                />
                <TouchableOpacity
                  style={tw.style(
                    "absolute top-2 right-2  px-2 py-1 rounded-full",
                    { backgroundColor: "#F97316" }
                  )}
                >
                  <Text style={tw.style("text-white text-xs font-semibold")}>
                    Donate Now
                  </Text>
                </TouchableOpacity>
                <DonationProgressBar item={item} />
              </View>
            </TouchableOpacity>
          ))
        ) : (
          <Text style={tw.style("text-white text-lg")}>
            No fundraisers available.
          </Text>
        )}
      </ScrollView>
    </View>
  );
};

export default FundraiserList;
