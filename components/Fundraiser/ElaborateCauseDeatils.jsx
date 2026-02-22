import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
  Alert,
  ToastAndroid,
  ActivityIndicator,
} from "react-native";
import React, { useState } from "react";
import tw from "tailwind-react-native-classnames";
import Ionicons from "@expo/vector-icons/Ionicons";
import { AntDesign } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";

const ElaborateCauseDetails = ({
  handleInputChange,
  formData,
  setFormData,
  setPage,
}) => {
  const [loading, setLoading] = useState(false);
  const [imageLoading, setImageLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const imagePicker = async () => {
    try {
      setImageLoading(true);

      // Request permissions
      const { status } =
        await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== "granted") {
        Alert.alert(
          "Permission Denied",
          "We need camera roll permissions to upload images."
        );
        return;
      }

      // Launch image library
      let result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 1,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const selectedImage = result.assets[0];
        setFormData({
          ...formData,
          CoverimageUrl: selectedImage.uri,
        });
      }
    } catch (error) {
      console.error("Image picker error:", error);
      Alert.alert("Error", "Failed to pick image. Please try again.");
    } finally {
      setImageLoading(false);
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fundraiserName?.trim()) {
      newErrors.fundraiserName = "Please enter the fundraiser name.";
    }
    if (!formData.causeDescription?.trim()) {
      newErrors.causeDescription = "Please describe your cause.";
    }
    if (!formData.Days?.trim()) {
      newErrors.Days = "Please enter the campaign period.";
    }
    if (!formData.CoverimageUrl) {
      newErrors.coverImage = "Please upload a cover image.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const continueBtn = async () => {
    if (!validateForm()) {
      ToastAndroid.show("Please fill all required fields.", ToastAndroid.SHORT);
      return;
    }

    setLoading(true);
    try {
      setPage(3);
    } catch (error) {
      Alert.alert("Error", "Failed to proceed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView
      style={tw.style("flex-1 p-8", { backgroundColor: "#121212" })}
      contentContainerStyle={{ paddingBottom: 200 }}
    >
      <View style={tw.style("items-center")}>
        <Text style={tw.style("text-white text-3xl font-bold")}>
          Elaborate Cause Details
        </Text>
      </View>

      <View>
        {!formData.CoverimageUrl ? (
          <TouchableOpacity onPress={imagePicker} disabled={imageLoading}>
            <View
              style={tw.style(
                "items-center mt-8 flex bg-gray-800 py-6 rounded-xl pl-2",
                {
                  borderColor: errors.coverImage ? "red" : "transparent",
                  borderWidth: errors.coverImage ? 1 : 0,
                }
              )}
            >
              {imageLoading ? (
                <ActivityIndicator size="large" color="#F97316" />
              ) : (
                <>
                  <Ionicons name="images-outline" size={84} color="white" />
                  <Text
                    style={tw.style("text-white font-bold text-2xl ml-8 my-4")}
                  >
                    Upload Cover Image
                  </Text>
                </>
              )}
            </View>
          </TouchableOpacity>
        ) : (
          <View style={tw.style("items-center mb-4")}>
            {imageLoading ? (
              <View
                style={tw.style(
                  "w-64 h-48 rounded-xl my-5 justify-center items-center"
                )}
              >
                <ActivityIndicator size="large" color="#F97316" />
              </View>
            ) : (
              <Image
                source={{ uri: formData.CoverimageUrl }}
                style={tw.style("w-64 h-48 rounded-xl my-5")}
              />
            )}
            <TouchableOpacity
              onPress={imagePicker}
              style={tw.style("mt-2")}
              disabled={imageLoading}
            >
              <Text style={tw.style("text-white")}>
                {imageLoading ? "Uploading..." : "Change Photo"}
              </Text>
            </TouchableOpacity>
          </View>
        )}
        {errors.coverImage && (
          <Text style={tw.style("text-red-500 text-sm mt-2 text-center")}>
            {errors.coverImage}
          </Text>
        )}
      </View>

      <View style={tw.style("bg-gray-800 mt-6 rounded-xl")}>
        <Text style={tw.style("text-white text-xl pt-4 px-4")}>
          Name your Fundraiser
        </Text>
        <TextInput
          style={tw.style("bg-white m-3 rounded-lg font-bold text-base p-3", {
            borderColor: errors.fundraiserName ? "red" : "transparent",
            borderWidth: errors.fundraiserName ? 1 : 0,
          })}
          placeholder="Eg: Help Ram fight cancer"
          placeholderTextColor="black"
          value={formData.fundraiserName || ""}
          onChangeText={(value) => handleInputChange("fundraiserName", value)}
        />
        {errors.fundraiserName && (
          <Text style={tw.style("text-red-500 text-sm mt-1 mx-3")}>
            {errors.fundraiserName}
          </Text>
        )}
      </View>

      <View style={tw.style("bg-gray-800 mt-6 rounded-xl p-4")}>
        <Text style={tw.style("text-white text-xl pb-2")}>
          Describe Your Cause
        </Text>
        <TextInput
          style={tw.style(
            "bg-white rounded-lg text-base p-3 h-40 text-black font-bold",
            {
              borderColor: errors.causeDescription ? "red" : "transparent",
              borderWidth: errors.causeDescription ? 1 : 0,
            }
          )}
          placeholder="Write your story. Keep it simple, personal, and about the specific use of funds."
          placeholderTextColor="gray"
          multiline
          numberOfLines={6}
          value={formData.causeDescription || ""}
          onChangeText={(value) => handleInputChange("causeDescription", value)}
        />
        {errors.causeDescription && (
          <Text style={tw.style("text-red-500 text-sm mt-1")}>
            {errors.causeDescription}
          </Text>
        )}
      </View>

      <View style={tw.style("bg-gray-800 mt-6 rounded-xl p-4")}>
        <Text style={tw.style("text-white text-xl pb-2")}>Campaign Period</Text>
        <TextInput
          style={tw.style(
            "bg-white rounded-lg text-base p-3 h-10 text-black font-bold",
            {
              borderColor: errors.Days ? "red" : "transparent",
              borderWidth: errors.Days ? 1 : 0,
            }
          )}
          placeholderTextColor="gray"
          placeholder="Enter your campaign period"
          value={formData.Days || ""}
          onChangeText={(value) => handleInputChange("Days", value)}
        />
        {errors.Days && (
          <Text style={tw.style("text-red-500 text-sm mt-1")}>
            {errors.Days}
          </Text>
        )}
      </View>

      <View style={tw.style("flex-row justify-between mt-6")}>
        <TouchableOpacity
          onPress={() => setPage(1)}
          style={tw.style(
            "flex-row py-2 px-4 rounded-xl mt-4 w-32 items-center",
            { backgroundColor: "#F97316" }
          )}
          disabled={loading}
        >
          <AntDesign
            style={tw.style("pr-4")}
            name="arrowleft"
            size={24}
            color="white"
          />
          <Text style={tw.style("text-white text-base pr-2 font-bold")}>
            Back
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={tw.style(
            "flex-row py-2 px-4 rounded-xl mt-4 w-32 items-center",
            { backgroundColor: "#F97316" }
          )}
          onPress={continueBtn}
          disabled={loading || imageLoading}
        >
          <Text style={tw.style("text-white text-base pr-2 font-bold")}>
            {loading ? "Processing..." : "Continue"}
          </Text>
          <AntDesign
            style={tw.style("pr-4")}
            name="arrowright"
            size={24}
            color="white"
          />
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default ElaborateCauseDetails;
