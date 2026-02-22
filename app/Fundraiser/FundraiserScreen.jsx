import {
  View,
  Text,
  Alert,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import React, { useState, useEffect } from "react";
import BeneficiaryDetails from "../../components/Fundraiser/BeneficiaryDetails";
import CauseDetails from "../../components/Fundraiser/CauseDetails";
import ElaborateCauseDeatils from "../../components/Fundraiser/ElaborateCauseDeatils";
import ProofDetails from "../../components/Fundraiser/ProofDetails";
import tw from "tailwind-react-native-classnames";
import { doc, updateDoc, collection, addDoc } from "firebase/firestore";
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { db } from "../../config/firebase";
import { useAuth } from "../../hooks/useAuth";

const FundraiserScreen = ({ navigation, route }) => {
  const { user } = useAuth();
  const [page, setPage] = useState(0);
  const [isEditing, setIsEditing] = useState(false);
  const [fundraiserId, setFundraiserId] = useState(null);
  const [fundraiserImage, setFundraiserImage] = useState(null);
  const [coverImage, setCoverImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const storage = getStorage();

  const [formData, setFormData] = useState({
    selectedBeneficiary: "",
    name: "",
    age: "",
    phone: "",
    gender: "",
    relation: "",
    percentage: "0",
    Days: "",
    collectedAmount: "0",
    currency: "INR",
    cause: "",
    amount: "",
    hospitalName: "",
    location: "",
    ailment: "",
    fundraiserName: "",
    causeDescription: "",
    CoverimageUrl: "",
    FundraiserImage: "",
    status: "request",
    name_Of_The_Organisation: "",
    Donations_will_support: "",
    city: "",
    cause_Relief: "",
  });

  useEffect(() => {
    if (route.params?.fundraiserData) {
      setFormData(route.params.fundraiserData);
      setFundraiserId(route.params.fundraiserId);
      setIsEditing(true);
    }
  }, [route.params?.fundraiserData, route.params?.fundraiserId]);

  const handleInputChange = (fieldName, value) => {
    setFormData((prev) => ({
      ...prev,
      [fieldName]: value,
    }));
  };

  const uploadImage = async (uri, path) => {
    if (!uri) return "";
    try {
      const response = await fetch(uri);
      const blob = await response.blob();
      const storageRef = ref(storage, path);
      await uploadBytes(storageRef, blob);
      return await getDownloadURL(storageRef);
    } catch (error) {
      console.error(`Error uploading ${path}:`, error);
      return "";
    }
  };

  const saveFundraiser = async () => {
    if (loading) return;
    setLoading(true);

    try {
      const [coverImageUrl, fundraiserImageUrl] = await Promise.all([
        coverImage
          ? uploadImage(coverImage, `fundraisers/${Date.now()}_cover.jpg`)
          : formData.CoverimageUrl,
        fundraiserImage
          ? uploadImage(
              fundraiserImage,
              `fundraisers/${Date.now()}_fundraiser.jpg`
            )
          : formData.FundraiserImage,
      ]);

      const updatedFormData = {
        ...formData,
        CoverimageUrl: coverImageUrl,
        FundraiserImage: fundraiserImageUrl,
      };

      if (isEditing && fundraiserId) {
        await updateDoc(
          doc(db, "users", user.uid, "fundraise", fundraiserId),
          updatedFormData
        );
        Alert.alert("Success", "Fundraiser updated successfully!");
      } else {
        const newDocRef = await addDoc(
          collection(db, "users", user.uid, "fundraise"),
          updatedFormData
        );
        setFundraiserId(newDocRef.id);
        Alert.alert("Success", "Fundraiser created successfully!");
      }

      navigation.goBack();
    } catch (error) {
      console.error("Error saving fundraiser:", error);
      Alert.alert("Error", `Failed to save fundraiser. ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const renderFormPage = () => {
    switch (page) {
      case 0:
        return (
          <BeneficiaryDetails
            {...{ handleInputChange, formData, setFormData, setPage }}
          />
        );
      case 1:
        return (
          <CauseDetails
            {...{ handleInputChange, formData, setFormData, setPage }}
          />
        );
      case 2:
        return (
          <ElaborateCauseDeatils
            {...{ handleInputChange, formData, setFormData, setPage }}
          />
        );
      case 3:
        return (
          <ProofDetails
            {...{ handleInputChange, formData, setFormData, setPage }}
          />
        );
      default:
        return (
          <Text style={tw.style("text-white text-center mt-10")}>
            Invalid page
          </Text>
        );
    }
  };

  return (
    <View style={tw.style("flex-1", { backgroundColor: "#121212" })}>
      {renderFormPage()}

      <View style={tw.style("flex-row justify-between p-4")}>
        {page > 0 && (
          <TouchableOpacity
            onPress={() => setPage(page - 1)}
            style={tw.style("bg-gray-500 px-5 py-3 rounded-lg")}
          >
            <Text style={tw.style("text-white text-lg")}>Back</Text>
          </TouchableOpacity>
        )}

        {page === 3 && (
          <TouchableOpacity
            onPress={saveFundraiser}
            style={tw.style(
              "bg-blue-500 px-5 py-3 rounded-lg flex-row items-center"
            )}
            disabled={loading}
          >
            {loading && (
              <ActivityIndicator
                size="small"
                color="#fff"
                style={tw.style("mr-2")}
              />
            )}
            <Text style={tw.style("text-white text-lg")}>
              {isEditing ? "Update Fundraiser" : "Create Fundraiser"}
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export default FundraiserScreen;
