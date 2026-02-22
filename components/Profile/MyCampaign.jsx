import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  ActivityIndicator,
} from "react-native";
import React, { useState, useEffect, useCallback } from "react";
import tw from "tailwind-react-native-classnames";
import { useAuth } from "../../hooks/useAuth";
import { collection, query, getDocs, onSnapshot } from "firebase/firestore";
import { db } from "../../config/firebase";
import { useNavigation } from "@react-navigation/native";

const MyCampaign = () => {
  const { user } = useAuth();
  const [campaign, setCampaign] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigation = useNavigation();

  const getFundraiserList = useCallback(() => {
    if (!user?.uid) return;

    const q = query(collection(db, "users", user.uid, "fundraise"));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        if (!snapshot.empty) {
          const data = snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
          }));
          setCampaign(data);
        } else {
          setCampaign([]);
        }
        setLoading(false);
      },
      (error) => {
        console.error("Error fetching fundraisers:", error);
        setLoading(false);
      }
    );

    return unsubscribe;
  }, [user?.uid]);

  useEffect(() => {
    const unsubscribe = getFundraiserList();
    return () => unsubscribe && unsubscribe();
  }, [getFundraiserList]);

  return (
    <View>
      <Text style={tw.style("text-white text-lg font-semibold mt-6")}>
        My Campaigns
      </Text>

      {loading ? (
        <ActivityIndicator
          size="large"
          color="#ffffff"
          style={tw.style("mt-5")}
        />
      ) : campaign.length > 0 ? (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={tw.style("mt-3")}
        >
          {campaign.map((item) => (
            <TouchableOpacity
              key={item.id}
              onPress={() =>
                navigation.navigate("FundraiserScreen", {
                  fundraiserId: item.id,
                  fundraiserData: item,
                })
              }
              style={tw.style("bg-gray-900 p-3 rounded-lg w-40 mr-3")}
            >
              <Image
                source={{
                  uri: item.CoverimageUrl || "https://via.placeholder.com/150",
                }}
                style={tw.style("w-full h-20 rounded-lg")}
                resizeMode="cover"
              />
              <Text style={tw.style("text-white font-bold mt-2")}>
                {item.fundraiserName || "Unnamed Campaign"}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      ) : (
        <Text style={tw.style("text-gray-400 text-sm mt-3")}>
          No campaigns found.
        </Text>
      )}
    </View>
  );
};

export default MyCampaign;
