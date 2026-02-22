import {
  View,
  Text,
  TouchableOpacity,
  Image,
  ScrollView,
  RefreshControl,
  Share,
} from "react-native";
import React, { useState } from "react";
import { Entypo } from "@expo/vector-icons";
import { useNavigation, useRoute } from "@react-navigation/native";
import tw from "tailwind-react-native-classnames";

const DonationDetails = () => {
  const navigation = useNavigation();
  const route = useRoute();

  const {
    ailment,
    location,
    cause,
    name = "",
    age = "",
    proof1,
    proof2,
    CoverimageUrl = "",
    hospitalName,
    fundraiserName = "No Title Available",
    collectedAmount = 0,
    amount = 0,
    percentage = 0,
    Days = "N/A",
    causeDescription = "No cause Description provided.",
  } = route.params?.donationDetails || {};

  const [expanded, setExpanded] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      console.log("Refreshing data...");
      setRefreshing(false);
    }, 2000);
  };

  const onShare = async () => {
    try {
      const shareMessage = `Help support this fundraiser: ${fundraiserName}\n\nGoal: ₹${amount}\nRaised: ₹${collectedAmount}\n\n${causeDescription}\n\nClick the link below to donate!`;

      await Share.share({
        message: shareMessage,
      });
    } catch (error) {
      console.log("Error sharing:", error);
    }
  };

  return (
    <ScrollView
      style={tw.style("flex-1 bg-black")}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          colors={["#F97316"]}
          tintColor="#F97316"
        />
      }
    >
      <View style={tw.style("relative w-full h-80")}>
        <Image
          source={{ uri: CoverimageUrl }}
          style={tw.style("w-full h-full rounded-b-3xl")}
          resizeMode="cover"
        />

        <View
          style={tw.style("absolute inset-0 bg-black opacity-40 rounded-b-3xl")}
        />

        <TouchableOpacity
          style={tw.style("absolute top-10 left-4 p-2 rounded-full", {
            backgroundColor: "#F97316",
          })}
          onPress={() => navigation.goBack()}
        >
          <Entypo name="chevron-thin-left" size={24} color="white" />
        </TouchableOpacity>

        <TouchableOpacity
          style={tw.style("absolute top-10 right-4 p-2 rounded-full", {
            backgroundColor: "#F97316",
          })}
          onPress={onShare}
        >
          <Entypo name="share" size={24} color="white" />
        </TouchableOpacity>
      </View>

      <View style={tw.style("p-6")}>
        <Text style={tw.style("text-white text-3xl font-bold mb-3")}>
          {fundraiserName}
        </Text>

        <View style={tw.style("flex-row justify-between items-center mb-2")}>
          <Text style={tw.style("text-white text-lg font-semibold")}>
            Raised: ₹{collectedAmount}
          </Text>
          <Text style={tw.style("text-white text-lg font-semibold")}>
            Goal: ₹{amount}
          </Text>
        </View>

        <View style={tw.style("mt-2 bg-gray-700 h-3 w-full rounded-full")}>
          <View
            style={tw.style(
              "h-3 rounded-full",
              { width: `${percentage}%` },
              { backgroundColor: "#F97316" }
            )}
          />
        </View>

        <View style={tw.style("flex-row justify-between mt-1")}>
          <Text style={tw.style("text-gray-400 text-sm")}>
            {percentage}% Donated
          </Text>
        </View>

        <Text style={tw.style("text-lg font-bold mt-4", { color: "#F97316" })}>
          {Days} Days Remaining
        </Text>

        <Text style={tw.style("text-white text-lg mt-6")}>
          Beneficiary Name:{" "}
          <Text style={tw.style("text-xl font-bold")}>{name}</Text>
        </Text>
        <Text style={tw.style("text-white text-lg mt-6")}>
          Beneficiary Age:{" "}
          <Text style={tw.style("text-xl font-bold")}>{age}</Text>
        </Text>

        {cause === "Medical" && (
          <View>
            <Text style={tw.style("text-white text-lg mt-6")}>
              Hospital Name:{" "}
              <Text style={tw.style("text-xl font-bold")}>{hospitalName}</Text>
            </Text>
            <Text style={tw.style("text-white text-lg mt-6")}>
              Hospital Location:{" "}
              <Text style={tw.style("text-xl font-bold")}>{location}</Text>
            </Text>
            <Text style={tw.style("text-white text-lg mt-6")}>
              Disease Name:{" "}
              <Text style={tw.style("text-xl font-bold")}>{ailment}</Text>
            </Text>
          </View>
        )}

        <Text style={tw.style("text-white text-lg font-bold mt-6")}>
          Description
        </Text>
        <Text
          numberOfLines={expanded ? undefined : 5}
          onPress={() => setExpanded(!expanded)}
          style={tw.style("text-gray-300 text-sm mt-2 leading-6")}
        >
          {causeDescription}
        </Text>

        <View style={tw.style("flex-row mx-6")}>
          <TouchableOpacity
            style={tw.style("p-4 rounded-lg mt-8 w-28 items-center mx-3", {
              backgroundColor: "#F97316",
            })}
            onPress={() => {
              navigation.navigate("PdfView", { pdfUrl: proof1 });
            }}
          >
            <Text style={tw.style("text-white font-bold")}>Proof 1</Text>
          </TouchableOpacity>

          {proof2 && (
            <TouchableOpacity
              style={tw.style("p-4 rounded-lg mt-8 w-28 items-center mx-3", {
                backgroundColor: "#F97316",
              })}
              onPress={() => {
                navigation.navigate("PdfView", { pdfUrl: proof2 });
              }}
            >
              <Text style={tw.style("text-white font-bold")}>Proof 2</Text>
            </TouchableOpacity>
          )}
        </View>

        <TouchableOpacity
          style={tw.style("p-4 rounded-lg mt-8", {
            backgroundColor: "#F97316",
          })}
          onPress={() =>
            navigation.navigate("PaymentOption", {
              title: fundraiserName,
              amount,
            })
          }
        >
          <Text
            style={tw.style("text-white text-center font-semibold text-lg")}
          >
            Donate Now
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default DonationDetails;
