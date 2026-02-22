import { View, Text, Image, TouchableOpacity, Dimensions } from "react-native";
import React, { useEffect, useState } from "react";
import Carousel from "react-native-reanimated-carousel";
import tw from "tailwind-react-native-classnames";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../config/firebase";

const screenWidth = Dimensions.get("window").width;

const FundraisersBanner = () => {
  const [banner, setBanner] = useState([]);

  useEffect(() => {
    getBanner();
  }, []);

  const getBanner = async () => {
    try {
      const snapshot = await getDocs(collection(db, "Slider"));
      const bannerData = snapshot.docs.map((doc) => ({
        id: doc.id,
        title: doc.data().title || "",
        amount: doc.data().amount || "",
        goal: doc.data().goal || "",
        daysLeft: doc.data().daysLeft || "",
        image: doc.data().image || "",
      }));
      setBanner(bannerData);
    } catch (error) {
      console.error("Error fetching onboarding slides:", error);
    }
  };

  return (
    <View>
      <Carousel
        data={banner}
        width={screenWidth * 0.9}
        height={330}
        autoPlay
        autoPlayInterval={4000}
        renderItem={({ item }) => (
          <View style={tw`relative rounded-2xl overflow-hidden`}>
            <Image
              source={{ uri: item.image }}
              style={[tw`w-full`, { height: 260 }]}
              resizeMode="cover"
            />
            <View
              style={[
                tw`absolute inset-0`,
                { backgroundColor: "rgba(0,0,0,0.5)" },
              ]}
            />
            <TouchableOpacity
              style={[
                tw`absolute top-3 right-3 px-3 py-1 rounded-full`,
                { backgroundColor: "#F97316" },
              ]}
            >
              <Text style={tw`text-white font-bold text-xs`}>Donate Now</Text>
            </TouchableOpacity>
            <View style={tw`absolute bottom-0 w-full p-5`}>
              <Text style={tw`text-white text-xl font-bold`}>{item.title}</Text>
              <View style={tw`flex-row justify-between mt-2`}>
                <Text style={[tw`text-lg font-semibold`, { color: "#FB923C" }]}>
                  {item.amount}
                </Text>
                <Text style={tw`text-white text-lg`}>
                  {item.daysLeft} days Left
                </Text>
              </View>
            </View>
          </View>
        )}
      />
    </View>
  );
};

export default FundraisersBanner;
