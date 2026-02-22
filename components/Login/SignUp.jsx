import { View, Text, TouchableOpacity, TextInput } from "react-native";
import React from "react";
import tw from "tailwind-react-native-classnames";
import { AntDesign } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import signup from "../../lib/Login/signup";
import { useAuth } from "../../hooks/useAuth";

const SignUp = ({
  email,
  password,
  phone_no,
  name,
  setEmail,
  setName,
  setPassword,
  setPhone_no,
  setSegmemt,
}) => {
  const { setLoading } = useAuth();

  return (
    <LinearGradient
      colors={["#121212", "#2E2E2E"]}
      style={tw.style("flex-1 justify-center px-6")}
    >
      <View style={tw.style("my-10 flex-row ")}>
        <TouchableOpacity onPress={() => setSegmemt(0)}>
          <AntDesign name="arrowleft" size={24} color="white" />
        </TouchableOpacity>
        <Text style={tw.style("text-white font-bold text-xl ml-2")}>
          Sign Up
        </Text>
      </View>
      <View style={tw.style("flex-1 items-center justify-center mb-12 ")}>
        <View style={tw.style("w-full justify-center")}>
          <Text
            style={tw.style("text-4xl text-white font-bold mb-6 text-center")}
          >
            Create Account
          </Text>

          <TextInput
            placeholder="Full Name"
            placeholderTextColor="#bbb"
            style={tw.style(
              "bg-gray-800 p-4 rounded-lg mb-4 text-white text-lg"
            )}
            value={name}
            onChangeText={setName}
          />
          <TextInput
            placeholder="Email"
            placeholderTextColor="#bbb"
            style={tw.style(
              "bg-gray-800 p-4 rounded-lg mb-4 text-white text-lg"
            )}
            value={email}
            onChangeText={setEmail}
          />
          <TextInput
            placeholder="Phone Number"
            placeholderTextColor="#bbb"
            style={tw.style(
              "bg-gray-800 p-4 rounded-lg mb-4 text-white text-lg"
            )}
            keyboardType="phone-pad"
            value={phone_no}
            onChangeText={setPhone_no}
          />
          <TextInput
            placeholder="Password"
            placeholderTextColor="#bbb"
            secureTextEntry
            style={tw.style(
              "bg-gray-800 p-4 rounded-lg mb-4 text-white text-lg"
            )}
            value={password}
            onChangeText={setPassword}
          />

          <TouchableOpacity
            style={[
              tw.style("py-3 rounded-full"),
              { backgroundColor: "#FF7700" },
            ]}
            onPress={() => signup(name, email, password, phone_no, setLoading)}
          >
            <Text
              style={tw.style("text-center text-white text-lg font-semibold")}
            >
              Sign Up
            </Text>
          </TouchableOpacity>

          <View style={tw.style("flex-row justify-center mt-6")}>
            <Text style={tw.style("text-gray-400")}>
              Already have an account?{" "}
            </Text>
            <TouchableOpacity onPress={() => setSegmemt(1)}>
              <Text style={tw.style("text-white font-bold")}>Sign In</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </LinearGradient>
  );
};

export default SignUp;
