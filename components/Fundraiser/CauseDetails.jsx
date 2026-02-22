import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import React, { useState } from "react";
import tw from "tailwind-react-native-classnames";
import {
  AntDesign,
  FontAwesome5,
  Ionicons,
  MaterialCommunityIcons,
  MaterialIcons,
} from "@expo/vector-icons";
import { TextInput } from "react-native-gesture-handler";
import { Picker } from "@react-native-picker/picker";
import { ToastAndroid } from "react-native";

const CauseDetails = ({
  handleInputChange,
  formData,
  setFormData,
  setPage,
}) => {
  const [errors, setErrors] = useState({});

  const causes = [
    {
      id: "Medical",
      icon: <FontAwesome5 name="stethoscope" size={24} />,
      label: "Medical",
    },
    {
      id: "Education",
      icon: <FontAwesome5 name="graduation-cap" size={24} />,
      label: "Education",
    },
    {
      id: "SocialRelief",
      icon: <Ionicons name="earth-sharp" size={24} />,
      label: "Social Relief ",
    },
    {
      id: "Other",
      icon: <MaterialIcons name="more-horiz" size={24} />,
      label: "Other",
    },
  ];

  const validateForm = () => {
    const newErrors = {};

    if (!formData.cause) {
      newErrors.cause = "Please select a cause.";
    }
    if (!formData.amount?.trim()) {
      newErrors.amount = "Please enter the amount.";
    }

    if (formData.cause === "Medical") {
      if (!formData.hospitalName?.trim()) {
        newErrors.hospitalName = "Please enter the hospital name.";
      }
      if (!formData.location?.trim()) {
        newErrors.location = "Please enter the hospital location.";
      }
      if (!formData.ailment?.trim()) {
        newErrors.ailment = "Please enter the ailment.";
      }
    } else if (formData.cause === "SocialRelief") {
      if (!formData.cause_Relief?.trim()) {
        newErrors.cause_Relief = "Please define the relief cause.";
      }
      if (!formData.location?.trim()) {
        newErrors.location = "Please enter the affected location.";
      }
    } else if (formData.cause === "Education") {
      if (!formData.course_name?.trim()) {
        newErrors.course_name = "Please enter the course name.";
      }
      if (!formData.institution_name?.trim()) {
        newErrors.institution_name = "Please enter the institution name.";
      }
      if (!formData.institution_location?.trim()) {
        newErrors.institution_location =
          "Please enter the institution location.";
      }
    } else if (formData.cause === "Other") {
      if (!formData.other_cause?.trim()) {
        newErrors.other_cause = "Please enter the cause name.";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleContinue = () => {
    if (!validateForm()) {
      ToastAndroid.show("Please fill all required fields.", ToastAndroid.SHORT);
      return;
    }
    setPage(2);
  };

  return (
    <ScrollView
      contentContainerStyle={{ paddingBottom: 100 }}
      style={tw.style("flex-1", { backgroundColor: "#121212" })}
    >
      <View style={tw.style("items-center mt-8")}>
        <Text style={tw.style("text-white text-3xl font-bold")}>
          Cause Details
        </Text>
      </View>

      <View style={tw.style("bg-gray-800 mt-10 p-6 mx-6 rounded-xl")}>
        <View style={tw.style("flex-row mb-4")}>
          {causes.slice(0, 2).map((item) => (
            <TouchableOpacity
              key={item.id}
              style={{
                flex: 0.5,
                flexDirection: "row",
                alignItems: "center",
                backgroundColor:
                  formData.cause === item.id ? "#F97316" : "transparent",
                padding: 7,
                borderRadius: 8,
                marginRight: 6,
                borderWidth: formData.cause === item.id ? 0 : 1,
                borderColor:
                  formData.cause === item.id ? "transparent" : "#F97316",
              }}
              onPress={() => handleInputChange("cause", item.id)}
            >
              {React.cloneElement(item.icon, {
                color: formData.cause === item.id ? "white" : "#F97316",
              })}
              <Text
                style={{
                  color: formData.cause === item.id ? "white" : "#F97316",
                  marginLeft: 8,
                }}
              >
                {item.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={tw.style("flex-row")}>
          {causes.slice(2, 4).map((item) => (
            <TouchableOpacity
              key={item.id}
              style={{
                flex: 0.5,
                flexDirection: "row",
                alignItems: "center",
                backgroundColor:
                  formData.cause === item.id ? "#F97316" : "transparent",
                padding: 7,
                borderRadius: 8,
                marginRight: 6,
                borderWidth: formData.cause === item.id ? 0 : 1,
                borderColor:
                  formData.cause === item.id ? "transparent" : "#F97316",
              }}
              onPress={() => handleInputChange("cause", item.id)}
            >
              {React.cloneElement(item.icon, {
                color: formData.cause === item.id ? "white" : "#F97316",
              })}
              <Text
                style={{
                  color: formData.cause === item.id ? "white" : "#F97316",
                  marginLeft: 8,
                }}
              >
                {item.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
        {errors.cause && (
          <Text style={tw.style("text-red-500 text-sm mt-2")}>
            {errors.cause}
          </Text>
        )}
      </View>

      <View style={tw.style("bg-gray-800 mt-10 p-6 mx-6 rounded-xl")}>
        <Text style={tw.style("text-white text-base")}>
          I am raising funds for a{"  "}
          <Text style={tw.style("text-lg font-bold", { color: "#F97316" })}>
            {formData.cause}
          </Text>{" "}
          cause
        </Text>
        <View style={tw.style("my-4")}>
          <Text style={tw.style("text-white text-base mb-2")}>Amount</Text>
          <View style={tw.style("flex-row items-center")}>
            <View style={tw.style("bg-white text-sm rounded-sm flex w-28")}>
              <Picker
                selectedValue={formData.currency}
                onValueChange={(itemValue) =>
                  handleInputChange("currency", itemValue)
                }
                style={tw.style("h-14 w-28")}
                dropdownIconColor="black"
              >
                <Picker.Item label="INR" value="INR" />
                <Picker.Item label="USD" value="USD" />
              </Picker>
            </View>
            <TextInput
              style={tw.style(
                "bg-white text-base h-14 px-3 rounded-sm flex-1 ml-2 text-lg",
                {
                  borderColor: errors.amount ? "red" : "transparent",
                  borderWidth: errors.amount ? 1 : 0,
                }
              )}
              placeholder="Enter Amount"
              placeholderTextColor="gray"
              keyboardType="numeric"
              value={formData.amount}
              onChangeText={(value) => handleInputChange("amount", value)}
            />
          </View>
          {errors.amount && (
            <Text style={tw.style("text-red-500 text-sm mt-1")}>
              {errors.amount}
            </Text>
          )}
        </View>
        {formData.cause === "Medical" && (
          <View>
            <View style={tw.style("mb-4")}>
              <Text style={tw.style("text-white text-base mb-2")}>
                Hospital Name
              </Text>
              <TextInput
                style={tw.style("bg-white text-base h-10 px-3 rounded-sm", {
                  borderColor: errors.hospitalName ? "red" : "transparent",
                  borderWidth: errors.hospitalName ? 1 : 0,
                })}
                placeholder="Enter Hospital Name"
                placeholderTextColor="gray"
                value={formData.hospitalName || ""}
                onChangeText={(value) =>
                  handleInputChange("hospitalName", value)
                }
              />
              {errors.hospitalName && (
                <Text style={tw.style("text-red-500 text-sm mt-1")}>
                  {errors.hospitalName}
                </Text>
              )}
            </View>
            <View style={tw.style("mb-4")}>
              <Text style={tw.style("text-white text-base mb-2")}>
                Location (City)
              </Text>
              <TextInput
                style={tw.style("bg-white text-base h-10 px-3 rounded-sm", {
                  borderColor: errors.location ? "red" : "transparent",
                  borderWidth: errors.location ? 1 : 0,
                })}
                placeholder="Enter location (city) of the hospital"
                placeholderTextColor="gray"
                value={formData.location || ""}
                onChangeText={(value) => handleInputChange("location", value)}
              />
              {errors.location && (
                <Text style={tw.style("text-red-500 text-sm mt-1")}>
                  {errors.location}
                </Text>
              )}
            </View>
            <View style={tw.style("mb-4")}>
              <Text style={tw.style("text-white text-base mb-2")}>
                Ailment (Disease Name)
              </Text>
              <TextInput
                style={tw.style("bg-white text-base h-10 px-3 rounded-sm", {
                  borderColor: errors.ailment ? "red" : "transparent",
                  borderWidth: errors.ailment ? 1 : 0,
                })}
                placeholder="Enter Ailment (Disease Name)"
                placeholderTextColor="gray"
                value={formData.ailment || ""}
                onChangeText={(value) => handleInputChange("ailment", value)}
              />
              {errors.ailment && (
                <Text style={tw.style("text-red-500 text-sm mt-1")}>
                  {errors.ailment}
                </Text>
              )}
            </View>
          </View>
        )}
        {formData.cause === "SocialRelief" && (
          <View>
            <View style={tw.style("mb-4")}>
              <Text style={tw.style("text-white text-base mb-2")}>
                Define the cause (disaster relief, poverty assistance)
              </Text>
              <TextInput
                style={tw.style("bg-white text-base h-10 px-3 rounded-sm", {
                  borderColor: errors.cause_Relief ? "red" : "transparent",
                  borderWidth: errors.cause_Relief ? 1 : 0,
                })}
                placeholder="Enter Relief cause"
                placeholderTextColor="gray"
                value={formData.cause_Relief || ""}
                onChangeText={(value) =>
                  handleInputChange("cause_Relief", value)
                }
              />
              {errors.cause_Relief && (
                <Text style={tw.style("text-red-500 text-sm mt-1")}>
                  {errors.cause_Relief}
                </Text>
              )}
            </View>
            <View style={tw.style("mb-4")}>
              <Text style={tw.style("text-white text-base mb-2")}>
                Location (City)
              </Text>
              <TextInput
                style={tw.style("bg-white text-base h-10 px-3 rounded-sm", {
                  borderColor: errors.location ? "red" : "transparent",
                  borderWidth: errors.location ? 1 : 0,
                })}
                placeholder="Enter location of the affected city"
                placeholderTextColor="gray"
                value={formData.location || ""}
                onChangeText={(value) => handleInputChange("location", value)}
              />
              {errors.location && (
                <Text style={tw.style("text-red-500 text-sm mt-1")}>
                  {errors.location}
                </Text>
              )}
            </View>
          </View>
        )}
        {formData.cause === "Education" && (
          <View>
            <View style={tw.style("mb-4")}>
              <Text style={tw.style("text-white text-base mb-2")}>
                Course Name
              </Text>
              <TextInput
                style={tw.style("bg-white text-base h-10 px-3 rounded-sm", {
                  borderColor: errors.course_name ? "red" : "transparent",
                  borderWidth: errors.course_name ? 1 : 0,
                })}
                placeholder="Enter course name"
                placeholderTextColor="gray"
                value={formData.course_name || ""}
                onChangeText={(value) =>
                  handleInputChange("course_name", value)
                }
              />
              {errors.course_name && (
                <Text style={tw.style("text-red-500 text-sm mt-1")}>
                  {errors.course_name}
                </Text>
              )}
            </View>
            <View style={tw.style("mb-4")}>
              <Text style={tw.style("text-white text-base mb-2")}>
                Institution Name
              </Text>
              <TextInput
                style={tw.style("bg-white text-base h-10 px-3 rounded-sm", {
                  borderColor: errors.institution_name ? "red" : "transparent",
                  borderWidth: errors.institution_name ? 1 : 0,
                })}
                placeholder="Enter institution name"
                placeholderTextColor="gray"
                value={formData.institution_name || ""}
                onChangeText={(value) =>
                  handleInputChange("institution_name", value)
                }
              />
              {errors.institution_name && (
                <Text style={tw.style("text-red-500 text-sm mt-1")}>
                  {errors.institution_name}
                </Text>
              )}
            </View>
            <View style={tw.style("mb-4")}>
              <Text style={tw.style("text-white text-base mb-2")}>
                Institution Location
              </Text>
              <TextInput
                style={tw.style("bg-white text-base h-10 px-3 rounded-sm", {
                  borderColor: errors.institution_location
                    ? "red"
                    : "transparent",
                  borderWidth: errors.institution_location ? 1 : 0,
                })}
                placeholder="Enter Institution Location"
                placeholderTextColor="gray"
                value={formData.institution_location || ""}
                onChangeText={(value) =>
                  handleInputChange("institution_location", value)
                }
              />
              {errors.institution_location && (
                <Text style={tw.style("text-red-500 text-sm mt-1")}>
                  {errors.institution_location}
                </Text>
              )}
            </View>
          </View>
        )}
        {formData.cause === "Other" && (
          <View>
            <View style={tw.style("mb-4")}>
              <Text style={tw.style("text-white text-base mb-2")}>
                Cause Name
              </Text>
              <TextInput
                style={tw.style("bg-white text-base h-10 px-3 rounded-sm", {
                  borderColor: errors.other_cause ? "red" : "transparent",
                  borderWidth: errors.other_cause ? 1 : 0,
                })}
                placeholder="Enter Cause name"
                placeholderTextColor="gray"
                value={formData.other_cause || ""}
                onChangeText={(value) =>
                  handleInputChange("other_cause", value)
                }
              />
              {errors.other_cause && (
                <Text style={tw.style("text-red-500 text-sm mt-1")}>
                  {errors.other_cause}
                </Text>
              )}
            </View>
          </View>
        )}
      </View>
      <View style={tw.style("flex-row justify-between p-6  mt-6")}>
        <TouchableOpacity
          onPress={() => setPage(0)}
          style={tw.style(
            "flex-row py-2 px-4 rounded-xl  mt-4 w-32 items-center ",
            { backgroundColor: "#F97316" }
          )}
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
            "flex-row py-2 px-4 rounded-xl  mt-4 w-32 items-center ",
            { backgroundColor: "#F97316" }
          )}
          onPress={handleContinue}
        >
          <Text style={tw.style("text-white text-base pr-2 font-bold")}>
            Continue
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

export default CauseDetails;
