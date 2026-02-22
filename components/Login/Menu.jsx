import {
  View,
  Text,
  ImageBackground,
  TouchableOpacity,
  Image,
} from "react-native";
import React from "react";
import tw from "tailwind-react-native-classnames";

const Menu = ({ setSegmemt }) => {
  return (
    <View style={tw.style("flex-1 bg-white")}>
      <ImageBackground
        source={{
          uri: "https://thumbs.dreamstime.com/b/two-businessmen-putting-money-donation-box-vector-isolated-illustration-129645201.jpg",
        }}
        resizeMode="contain"
        style={tw.style("flex-1")}
      >
        <View style={tw.style("absolute bottom-0 w-full p-6 bg-white mb-10")}>
          <TouchableOpacity
            style={tw.style("w-full py-3 rounded-full mb-4 bg-gray-500")}
            onPress={() => setSegmemt(2)}
          >
            <Text
              style={tw.style("text-white text-lg font-semibold text-center")}
            >
              Sign Up
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={tw.style("w-full py-3 rounded-full bg-black")}
            onPress={() => setSegmemt(1)}
          >
            <Text
              style={tw.style("text-white text-lg font-semibold text-center")}
            >
              Sign In
            </Text>
          </TouchableOpacity>
        </View>
      </ImageBackground>
    </View>
  );
};

export default Menu;
