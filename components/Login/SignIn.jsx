import { View, Text, TouchableOpacity } from "react-native";
import React from "react";
import { TextInput } from "react-native-gesture-handler";
import { AntDesign, FontAwesome5 } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import tw from "tailwind-react-native-classnames";
import signin from "../../lib/Login/signin";
import { useAuth } from "../../hooks/useAuth";
const SignIn = ({ email, password, setEmail, setPassword, setSegmemt }) => {
  const { setLoading } = useAuth();
  return (
    <View style={tw.style("flex-1")}>
      <LinearGradient
        colors={["#121212", "#2E2E2E"]}
        style={tw.style("flex-1 justify-center px-6")}
      >
        <View style={tw.style(`absolute top-12 left-6 flex-row items-center`)}>
          <TouchableOpacity onPress={() => setSegmemt(0)}>
            <AntDesign name="arrowleft" size={24} color="white" />
          </TouchableOpacity>
          <Text style={tw.style(`text-white font-bold text-xl ml-2`)}>
            Sign In
          </Text>
        </View>
        <View style={tw.style(`flex-1 justify-center`)}>
          <Text
            style={tw.style(`text-4xl text-white font-bold mb-1 text-center`)}
          >
            Welcome Back
          </Text>
          <Text style={tw.style(`text-lg text-gray-300 mb-6 text-center mb-9`)}>
            A Helping Hand For A Hoping Heart
          </Text>

          <View
            style={tw.style(
              `bg-gray-800 p-2 rounded-lg mb-4 flex-row items-center`
            )}
          >
            <FontAwesome5
              name="user-alt"
              size={24}
              color="white"
              style={tw.style(`pr-3`)}
            />
            <TextInput
              placeholder="Email"
              placeholderTextColor="#bbb"
              style={tw.style(`flex-1 text-white text-lg`)}
              value={email}
              onChangeText={setEmail}
            />
          </View>

          <View
            style={tw.style(
              `bg-gray-800 p-2 rounded-lg mb-2 flex-row items-center`
            )}
          >
            <FontAwesome5
              name="lock"
              size={24}
              color="white"
              style={tw.style(`pr-3`)}
            />
            <TextInput
              placeholder="Password"
              placeholderTextColor="#bbb"
              secureTextEntry
              style={tw.style(`flex-1 text-white text-lg`)}
              value={password}
              onChangeText={setPassword}
            />
          </View>

          <TouchableOpacity style={tw.style(`mb-9`)}>
            <Text style={tw.style(`text-right text-gray-400`)}>
              Forgot Password?
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              tw.style(`py-3 rounded-full`, { backgroundColor: "#FF7700" }),
            ]}
            onPress={() => signin(email, password, setLoading)}
          >
            <Text
              style={tw.style(`text-center text-white text-lg font-semibold`)}
            >
              Sign In
            </Text>
          </TouchableOpacity>

          <View style={tw.style(`flex-row justify-center mt-6`)}>
            <Text style={tw.style(`text-gray-400`)}>
              Don't have an account?{" "}
            </Text>
            <TouchableOpacity onPress={() => setSegmemt(2)}>
              <Text style={tw.style(`text-white font-bold`)}>Sign Up</Text>
            </TouchableOpacity>
          </View>
        </View>
      </LinearGradient>
    </View>
  );
};

export default SignIn;
