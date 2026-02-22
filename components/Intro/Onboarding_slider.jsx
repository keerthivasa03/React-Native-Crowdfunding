import {
  View,
  Text,
  ImageBackground,
  TouchableOpacity,
  StatusBar,
} from "react-native";
import React, { useState, useEffect, useRef } from "react";
import Onboarding from "react-native-onboarding-swiper";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import tw from "tailwind-react-native-classnames";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../config/firebase";

const OnboardingSlider = () => {
  const navigation = useNavigation();
  const onboardingRef = useRef(null);
  const [pages, setPages] = useState([]);

  useEffect(() => {
    getSlider();
  }, []);

  const getSlider = async () => {
    try {
      const snapshot = await getDocs(collection(db, "Intro-Slider"));
      const sliderData = snapshot.docs.map((doc) => ({
        id: parseInt(doc.id),
        backgroundColor: doc.data().backgroundColor || "#000",
        image: doc.data().image || "",
        title: doc.data().title || "",
        subtitle: doc.data().subtitle || "",
      }));

      setPages(sliderData);
    } catch (error) {
      console.error("Error fetching onboarding slides:", error);
    }
  };

  const handleNext = (currentIndex) => {
    const nextPage = currentIndex + 1;
    if (nextPage < pages.length) {
      onboardingRef.current?.goToPage(nextPage, true);
    } else {
      navigation.navigate("Login");
    }
  };

  return (
    <>
      <StatusBar hidden />
      {pages.length > 0 ? (
        <Onboarding
          ref={onboardingRef}
          onSkip={() => navigation.replace("Login")}
          onDone={() => navigation.replace("Login")}
          bottomBarHeight={0}
          showNext={false}
          showDone={false}
          pages={pages.map((page, index) => ({
            backgroundColor: page.backgroundColor,
            image: (
              <ImageBackground
                key={page.id}
                source={
                  page.image
                    ? { uri: page.image }
                    : require("../../assets/images/slider-1.jpg")
                }
                style={tw.style(
                  "w-full h-full justify-center items-center mt-16 "
                )}
              >
                <View
                  style={tw.style(
                    "absolute top-0 left-0 w-full h-full bg-black opacity-40"
                  )}
                />

                <TouchableOpacity
                  style={tw.style("absolute top-10 right-5 px-3 py-2")}
                  onPress={() => navigation.navigate("Login")}
                >
                  <Text style={tw.style("text-white text-lg font-bold")}>
                    Skip
                  </Text>
                </TouchableOpacity>

                <View style={tw.style("absolute bottom-28 w-4/5 items-center")}>
                  <Text
                    style={tw.style(
                      "text-white text-2xl font-bold text-center"
                    )}
                  >
                    {page.title}
                  </Text>
                  <Text
                    style={tw.style("text-white text-base text-center mt-2")}
                  >
                    {page.subtitle}
                  </Text>
                </View>

                <TouchableOpacity
                  style={tw.style("absolute bottom-12")}
                  onPress={() => handleNext(index)}
                >
                  <Ionicons
                    name="arrow-forward-circle"
                    size={50}
                    color="#fff"
                  />
                </TouchableOpacity>
              </ImageBackground>
            ),
            title: "",
            subtitle: "",
          }))}
        />
      ) : (
        <View style={tw.style("flex-1 justify-center items-center bg-black")}>
          <Text style={tw.style("text-white text-lg")}>Loading...</Text>
        </View>
      )}
    </>
  );
};

export default OnboardingSlider;
