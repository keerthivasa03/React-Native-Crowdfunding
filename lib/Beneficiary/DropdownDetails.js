import React from "react";
import { View, Modal, TouchableOpacity, FlatList, Text } from "react-native";
import tw from "tailwind-react-native-classnames";
import BeneficiaryItem from "./BeneficiaryItem";

const beneficiaries = [
  { category: "Myself", type: "single", icon: "user" },
  {
    category: "My family",
    description: "Next of kin & relatives",
    options: [
      { label: "Individual", icon: "user" },
      { label: "Group", icon: "users" },
    ],
  },
  {
    category: "My friends",
    description: "Classmates, colleagues & people I know",
    options: [
      { label: "Individual", icon: "user" },
      { label: "Group", icon: "users" },
    ],
  },
  {
    category: "Others",
    description: "People, animals, businesses, communities, etc.",
    options: [
      { label: "Individual", icon: "user" },
      { label: "Group", icon: "users" },
    ],
  },
  {
    category: "Registered NGO",
    description: "A registered non-profit with a PAN card",
    type: "ngo",
    icon: "building",
  },
];

const DropdownDetails = ({ visible, onClose, onSelect }) => {
  return (
    <Modal transparent={true} visible={visible} animationType="slide">
      <View
        style={tw.style(
          "flex-1 justify-center items-center bg-black bg-opacity-50"
        )}
      >
        <View style={tw.style("w-11/12 bg-white p-4 rounded-lg shadow-lg")}>
          <FlatList
            data={beneficiaries}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({ item }) => (
              <BeneficiaryItem item={item} onSelect={onSelect} />
            )}
          />

          <TouchableOpacity
            onPress={onClose}
            style={tw.style("mt-4 p-3 bg-red-500 rounded-lg")}
          >
            <Text style={tw.style("text-white text-center text-lg")}>
              Close
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default DropdownDetails;
