import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import tw from "tailwind-react-native-classnames";
import { FontAwesome5 } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import MyselfScreen from "../../components/Fundraiser/MyselfScreen";

const BeneficiaryItem = ({ item, onSelect }) => {
  const navigation = useNavigation();

  const handlePress = () => {
    if (item.category === "Myself") {
      <MyselfScreen />;
      onSelect(item.category);
    } else {
      onSelect(item.category);
    }
  };

  return (
    <View style={tw.style("mb-3")}>
      {item.type === "single" || item.type === "ngo" ? (
        <TouchableOpacity
          style={tw.style(
            "p-3 rounded-lg border border-gray-300 bg-gray-100 flex-row items-center"
          )}
          onPress={handlePress}
        >
          {item.icon && (
            <FontAwesome5 name={item.icon} size={20} style={tw.style("mr-3")} />
          )}
          <Text style={tw.style("text-lg")}>{item.category}</Text>
        </TouchableOpacity>
      ) : (
        <View>
          <Text style={tw.style("text-lg font-semibold")}>{item.category}</Text>
          {item.description && (
            <Text style={tw.style("text-gray-500 text-sm mb-2")}>
              {item.description}
            </Text>
          )}
          <View style={tw.style("flex-row gap-3")}>
            {item.options.map((option, index) => (
              <TouchableOpacity
                key={index}
                style={tw.style(
                  "flex-1 p-3 rounded-lg border border-gray-300 bg-gray-100 flex-row items-center justify-center"
                )}
                onPress={() => onSelect(item.category, option.label)}
              >
                <FontAwesome5 name={option.icon} size={18} />
                <Text style={tw.style("ml-2 text-lg")}>{option.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}
    </View>
  );
};

export default BeneficiaryItem;
