import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
  ToastAndroid,
  Alert,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import tw from "tailwind-react-native-classnames";
import { MaterialIcons, Entypo, AntDesign } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { useNavigation } from "@react-navigation/native";

const BeneficiaryDetails = ({
  handleInputChange,
  formData,
  setFormData,
  setPage,

  ValidationRef,
}) => {
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const navigation = useNavigation();
  const [FundraiserImage, setFundraiserImage] = useState();
  const validateForm = () => {
    const newErrors = {};

    if (!formData.selectedBeneficiary) {
      newErrors.selectedBeneficiary = "Please select a beneficiary type.";
    }
    if (!formData.name?.trim()) {
      newErrors.name = "Please enter the beneficiary's name.";
    }
    if (!formData.age?.trim()) {
      newErrors.age = "Please enter the beneficiary's age.";
    }
    if (!formData.phone?.trim()) {
      newErrors.phone = "Please enter the beneficiary's phone number.";
    }
    if (!formData.gender) {
      newErrors.gender = "Please select the beneficiary's gender.";
    }
    if (!formData.city?.trim()) {
      newErrors.city = "Please enter the beneficiary's city.";
    }
    if (formData.selectedBeneficiary === "ngo") {
      if (!formData.name_Of_The_Organisation?.trim()) {
        newErrors.name_Of_The_Organisation =
          "Please enter the organisation name.";
      }
      if (!formData.Donations_will_support?.trim()) {
        newErrors.Donations_will_support =
          "Please specify how donations will be used.";
      }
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
      setPage(1);
    } catch (error) {
      console.error("Error:", error);
      Alert.alert("Error", "Failed to proceed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const imagePicker = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      Alert.alert(
        "Permission Denied",
        "We need camera roll permissions to upload images."
      );
      return;
    }

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled) {
      setFundraiserImage(result.assets[0].uri);
    }
  };

  return (
    <ScrollView
      style={tw.style("flex-1", { backgroundColor: "#121212" })}
      contentContainerStyle={{ paddingBottom: 100 }}
    >
      <View style={tw.style("items-center mt-8")}>
        <Text style={tw.style("text-white text-3xl font-bold")}>
          Beneficiary Details
        </Text>
      </View>
      <TouchableOpacity
        style={tw.style("absolute top-7 left-4 p-2 rounded-full ", {
          backgroundColor: "#F97316",
        })}
        onPress={() => navigation.goBack()}
      >
        <Entypo name="chevron-thin-left" size={24} color="white" />
      </TouchableOpacity>
      <View style={tw.style("bg-gray-800 mt-10 p-6 mx-6 rounded-xl")}>
        <View style={tw.style("mb-4")}>
          <Text style={tw.style("text-white text-base mb-2")}>
            This Fundraiser will benefit
          </Text>
          <View
            style={tw.style("bg-white rounded-sm", {
              borderColor: errors.selectedBeneficiary ? "red" : "transparent",
              borderWidth: errors.selectedBeneficiary ? 1 : 0,
            })}
          >
            <Picker
              selectedValue={formData.selectedBeneficiary}
              onValueChange={(itemValue) =>
                handleInputChange("selectedBeneficiary", itemValue)
              }
              style={tw.style("h-14")}
              dropdownIconColor="black"
            >
              <Picker.Item label="Choose" value="" />
              <Picker.Item label="My Self" value="self" />
              <Picker.Item label="Family Member" value="family" />
              <Picker.Item label="Friend" value="friend" />
              <Picker.Item label="NGO" value="ngo" />
              <Picker.Item label="Other" value="other" />
            </Picker>
          </View>
          {errors.selectedBeneficiary && (
            <Text style={tw.style("text-red-500 text-sm mt-1")}>
              {errors.selectedBeneficiary}
            </Text>
          )}
        </View>

        {formData.selectedBeneficiary !== "" && (
          <View>
            {!FundraiserImage ? (
              <TouchableOpacity onPress={imagePicker}>
                <View style={tw.style("relative items-center mb-4")}>
                  <MaterialIcons
                    name="account-circle"
                    size={84}
                    color="white"
                  />
                  <Entypo
                    style={tw.style(
                      "absolute text-white bg-black right-24 bottom-6 mr-6 rounded-full"
                    )}
                    name="plus"
                    size={26}
                  />
                  <Text style={tw.style("text-white")}>Beneficiary Photo</Text>
                </View>
              </TouchableOpacity>
            ) : (
              <View style={tw.style("items-center mb-4")}>
                <Image
                  source={{ uri: FundraiserImage }}
                  style={tw.style("w-24 h-24 rounded-full")}
                />
                <TouchableOpacity
                  onPress={imagePicker}
                  style={tw.style("mt-2")}
                >
                  <Text style={tw.style("text-white")}>Change Photo</Text>
                </TouchableOpacity>
              </View>
            )}
            {formData.selectedBeneficiary === "ngo" && (
              <View>
                <View style={tw.style("mb-4")}>
                  <Text style={tw.style("text-white text-base mb-2")}>
                    Name of the organisation
                  </Text>
                  <TextInput
                    style={tw.style("bg-white text-base h-10 px-3 rounded-sm", {
                      borderColor: errors.name_Of_The_Organisation
                        ? "red"
                        : "transparent",
                      borderWidth: errors.name_Of_The_Organisation ? 1 : 0,
                    })}
                    placeholder="Enter organisation name"
                    placeholderTextColor="gray"
                    value={formData.name_Of_The_Organisation || ""}
                    onChangeText={(value) =>
                      handleInputChange("name_Of_The_Organisation", value)
                    }
                  />
                  {errors.name_Of_The_Organisation && (
                    <Text style={tw.style("text-red-500 text-sm mt-1")}>
                      {errors.name_Of_The_Organisation}
                    </Text>
                  )}
                </View>
                <View style={tw.style("mb-4")}>
                  <Text style={tw.style("text-white text-base mb-2")}>
                    Donations will support
                  </Text>
                  <TextInput
                    style={tw.style("bg-white text-base h-10 px-3 rounded-sm", {
                      borderColor: errors.Donations_will_support
                        ? "red"
                        : "transparent",
                      borderWidth: errors.Donations_will_support ? 1 : 0,
                    })}
                    placeholder="Enter name"
                    placeholderTextColor="gray"
                    value={formData.Donations_will_support || ""}
                    onChangeText={(value) =>
                      handleInputChange("Donations_will_support", value)
                    }
                  />
                  {errors.Donations_will_support && (
                    <Text style={tw.style("text-red-500 text-sm mt-1")}>
                      {errors.Donations_will_support}
                    </Text>
                  )}
                </View>
              </View>
            )}
            {formData.selectedBeneficiary !== "ngo" && (
              <View>
                <View style={tw.style("mb-4")}>
                  <Text style={tw.style("text-white text-base mb-2")}>
                    Beneficiary Name
                  </Text>
                  <TextInput
                    style={tw.style("bg-white text-base h-10 px-3 rounded-sm", {
                      borderColor: errors.name ? "red" : "transparent",
                      borderWidth: errors.name ? 1 : 0,
                    })}
                    placeholder="Enter full name"
                    placeholderTextColor="gray"
                    value={formData.name}
                    onChangeText={(value) => handleInputChange("name", value)}
                  />
                  {errors.name && (
                    <Text style={tw.style("text-red-500 text-sm mt-1")}>
                      {errors.name}
                    </Text>
                  )}
                </View>
                <View style={tw.style("mb-4")}>
                  <Text style={tw.style("text-white text-base mb-2")}>Age</Text>
                  <TextInput
                    style={tw.style("bg-white text-base h-10 px-3 rounded-sm", {
                      borderColor: errors.age ? "red" : "transparent",
                      borderWidth: errors.age ? 1 : 0,
                    })}
                    placeholder="Enter age"
                    placeholderTextColor="gray"
                    keyboardType="numeric"
                    value={formData.age}
                    onChangeText={(value) => handleInputChange("age", value)}
                  />
                  {errors.age && (
                    <Text style={tw.style("text-red-500 text-sm mt-1")}>
                      {errors.age}
                    </Text>
                  )}
                </View>
                <View style={tw.style("mb-4")}>
                  <Text style={tw.style("text-white text-base mb-2")}>
                    Phone No.
                  </Text>
                  <TextInput
                    style={tw.style("bg-white text-base h-10 px-3 rounded-sm", {
                      borderColor: errors.phone ? "red" : "transparent",
                      borderWidth: errors.phone ? 1 : 0,
                    })}
                    placeholder="Enter Phone No."
                    placeholderTextColor="gray"
                    keyboardType="numeric"
                    value={formData.phone}
                    onChangeText={(value) => handleInputChange("phone", value)}
                  />
                  {errors.phone && (
                    <Text style={tw.style("text-red-500 text-sm mt-1")}>
                      {errors.phone}
                    </Text>
                  )}
                </View>
                <View style={tw.style("mb-4")}>
                  <Text style={tw.style("text-white text-base mb-2")}>
                    Location (city)
                  </Text>
                  <TextInput
                    style={tw.style("bg-white text-base h-10 px-3 rounded-sm", {
                      borderColor: errors.city ? "red" : "transparent",
                      borderWidth: errors.city ? 1 : 0,
                    })}
                    placeholder="Enter your city"
                    placeholderTextColor="gray"
                    value={formData.city || ""}
                    onChangeText={(value) => handleInputChange("city", value)}
                  />
                  {errors.city && (
                    <Text style={tw.style("text-red-500 text-sm mt-1")}>
                      {errors.city}
                    </Text>
                  )}
                </View>
                <View style={tw.style("mb-4")}>
                  <Text style={tw.style("text-white text-base mb-2")}>
                    Gender
                  </Text>
                  <View style={tw.style("flex-row justify-between")}>
                    <TouchableOpacity
                      style={tw.style(
                        "flex-1 items-center py-2 mx-1 rounded-sm",
                        {
                          backgroundColor:
                            formData.gender === "Male" ? "#F97316" : "white",
                        }
                      )}
                      onPress={() => handleInputChange("gender", "Male")}
                    >
                      <Text
                        style={tw.style(
                          `text-base ${
                            formData.gender === "Male"
                              ? "text-white font-bold"
                              : "text-black"
                          }`
                        )}
                      >
                        Male
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={tw.style(
                        "flex-1 items-center py-2 mx-1 rounded-sm",
                        {
                          backgroundColor:
                            formData.gender === "Female" ? "#F97316" : "white",
                        }
                      )}
                      onPress={() => handleInputChange("gender", "Female")}
                    >
                      <Text
                        style={tw.style(
                          `text-base ${
                            formData.gender === "Female"
                              ? "text-white font-bold"
                              : "text-black"
                          }`
                        )}
                      >
                        Female
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={tw.style(
                        "flex-1 items-center py-2 mx-1 rounded-sm",
                        {
                          backgroundColor:
                            formData.gender === "Others" ? "#F97316" : "white",
                        }
                      )}
                      onPress={() => handleInputChange("gender", "Others")}
                    >
                      <Text
                        style={tw.style(
                          `text-base ${
                            formData.gender === "Others"
                              ? "text-white font-bold"
                              : "text-black"
                          }`
                        )}
                      >
                        Others
                      </Text>
                    </TouchableOpacity>
                  </View>
                  {errors.gender && (
                    <Text style={tw.style("text-red-500 text-sm mt-1")}>
                      {errors.gender}
                    </Text>
                  )}
                </View>
                {(formData.selectedBeneficiary === "other" ||
                  formData.selectedBeneficiary === "family") && (
                  <View style={tw.style("mb-4")}>
                    <Text style={tw.style("text-white text-base mb-2")}>
                      Relation to Organizer
                    </Text>
                    <TextInput
                      style={tw.style(
                        "bg-white text-base h-10 px-3 rounded-sm"
                      )}
                      placeholder="e.g., Family Member, Friend"
                      placeholderTextColor="gray"
                      value={formData.relation}
                      onChangeText={(value) =>
                        handleInputChange("relation", value)
                      }
                    />
                  </View>
                )}
              </View>
            )}

            <View style={tw.style("flex items-end")}>
              <TouchableOpacity
                style={tw.style(
                  "flex-row py-2 px-4 rounded-xl mt-4 w-32 items-center",
                  { backgroundColor: "#F97316" }
                )}
                onPress={continueBtn}
                disabled={loading}
              >
                <Text style={tw.style("text-white text-base pr-2 font-bold")}>
                  {loading ? "Uploading..." : "Continue"}
                </Text>
                <AntDesign
                  style={tw.style("pr-4")}
                  name="arrowright"
                  size={24}
                  color="white"
                />
              </TouchableOpacity>
            </View>
          </View>
        )}
      </View>
    </ScrollView>
  );
};

export default BeneficiaryDetails;
