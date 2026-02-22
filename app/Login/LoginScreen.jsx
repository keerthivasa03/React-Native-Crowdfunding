import { View, Text } from "react-native";
import React, { useEffect, useState } from "react";
import Menu from "../../components/Login/Menu";
import SignIn from "../../components/Login/SignIn";
import SignUp from "../../components/Login/SignUp";
import tw from "tailwind-react-native-classnames";

const LoginScreen = () => {
  const [segmemt, setSegmemt] = useState(0); // 0.menu 1.signin 2.sign up
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [phone_no, setPhone_no] = useState("");

  const sharedState = {
    email,
    password,
    phone_no,
    name,
    segmemt,
    setEmail,
    setName,
    setPassword,
    setPhone_no,
    setSegmemt,
  };
  useEffect(() => {
    setEmail(""), setName(""), setPassword(""), setPhone_no("");
  }, [segmemt]);
  return (
    <View style={tw.style("flex-1")}>
      {segmemt === 0 ? (
        <Menu {...sharedState} />
      ) : segmemt === 1 ? (
        <SignIn {...sharedState} />
      ) : (
        <SignUp {...sharedState} />
      )}
    </View>
  );
};

export default LoginScreen;
