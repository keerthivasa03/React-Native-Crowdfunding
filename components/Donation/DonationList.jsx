import {
  View,
  Text,
  FlatList,
  Image,
  ActivityIndicator,
  TouchableOpacity,
  RefreshControl,
} from "react-native";
import React, { useEffect, useState, useCallback } from "react";
import tw from "tailwind-react-native-classnames";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../../config/firebase";
import DonationProgressBar from "../Home/DonationProgressBar";
import { useNavigation, useFocusEffect } from "@react-navigation/native";

const DonationList = ({ selectedCategory }) => {
  const [donationList, setDonationList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [refreshing, setRefreshing] = useState(false);
  const navigation = useNavigation();

  const getDonationList = useCallback(async () => {
    try {
      if (!selectedCategory) {
        setDonationList([]);
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);
      let q;
      if (selectedCategory !== "All") {
        q = query(
          collection(db, "Fundraisers"),
          where("status", "==", "approved"),
          where("cause", "==", selectedCategory)
        );
      } else {
        q = query(
          collection(db, "Fundraisers"),
          where("status", "==", "approved")
        );
      }
      const snapshot = await getDocs(q);

      if (!snapshot.empty) {
        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setDonationList(data);
      } else {
        setDonationList([]);
      }
    } catch (error) {
      console.error("Error fetching Donation List:", error);
      setError("Failed to load fundraisers.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [selectedCategory]);

  useFocusEffect(
    useCallback(() => {
      getDonationList();
    }, [getDonationList])
  );

  const onRefresh = () => {
    setRefreshing(true);
    getDonationList();
  };

  if (loading) {
    return (
      <View style={tw.style("flex-1 justify-center items-center mt-10")}>
        <ActivityIndicator size="large" color="#00ff00" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={tw.style("flex-1 justify-center items-center")}>
        <Text style={tw.style("text-red-500 text-lg")}>{error}</Text>
      </View>
    );
  }

  if (donationList.length === 0) {
    return (
      <View style={tw.style("flex-1 justify-center items-center")}>
        <Text style={tw.style("text-white text-lg")}>
          No fundraisers available.
        </Text>
      </View>
    );
  }

  return (
    <FlatList
      nestedScrollEnabled
      data={donationList}
      keyExtractor={(item) => item.id}
      initialNumToRender={5}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
      renderItem={({ item }) => (
        <TouchableOpacity
          onPress={() =>
            navigation.navigate("DonationDetails", { donationDetails: item })
          }
        >
          <View style={tw.style("bg-gray-800 my-2 mx-2 p-4 rounded-2xl")}>
            <View style={tw.style("flex-row items-center")}>
              <Image
                source={
                  item.CoverimageUrl
                    ? { uri: item.CoverimageUrl }
                    : require("../../assets/images/demo.jpg")
                }
                resizeMode="cover"
                style={tw.style("w-28 h-28 rounded-lg")}
              />
              <View style={tw.style("flex-1 mx-4")}>
                <DonationProgressBar item={item} />
              </View>
            </View>
          </View>
        </TouchableOpacity>
      )}
    />
  );
};

export default DonationList;
