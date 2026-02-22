import { View, Text, TouchableOpacity, Image, Alert } from "react-native";
import React, { useState, useEffect } from "react";
import * as ImagePicker from "expo-image-picker";
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { doc, setDoc, serverTimestamp, getDoc } from "firebase/firestore";
import tw from "tailwind-react-native-classnames";
import { useAuth } from "../../hooks/useAuth";
import { storage, db } from "../../config/firebase";

const HeaderProfile = () => {
  const { user } = useAuth();
  const [imageUrl, setImageUrl] = useState("");
  const [profileImage, setProfileImage] = useState("");

  useEffect(() => {
    getProfileImage();
  }, []);

  const getProfileImage = async () => {
    try {
      const userProfileRef = doc(db, "users", user.uid);
      const docSnap = await getDoc(userProfileRef);

      if (docSnap.exists()) {
        setProfileImage(docSnap.data().imageUrl || "");
      } else {
        setProfileImage("");
      }
    } catch (error) {
      console.error("Error fetching profile image:", error);
    }
  };

  const uploadData = async (downloadURL) => {
    try {
      const userProfileRef = doc(db, "users", user.uid);
      await setDoc(userProfileRef, { imageUrl: downloadURL }, { merge: true });
      setProfileImage(downloadURL);
      Alert.alert("Success", "Profile picture updated in Firestore!");
    } catch (error) {
      console.error("Error saving image to Firestore: ", error);
      Alert.alert("Error", "Failed to save profile picture.");
    }
  };

  const pickImageAndUpload = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled && result.assets.length > 0) {
      const image = result.assets[0];
      const response = await fetch(image.uri);
      const blob = await response.blob();
      const folder = "User_profile";
      const filename = `user_${user?.uid || "guest"}_${Date.now()}.jpg`;
      const storageRef = ref(
        storage,
        `/CrowdFunding/${user.uid}/${folder}/${filename}`
      );

      try {
        await uploadBytes(storageRef, blob);
        const downloadURL = await getDownloadURL(storageRef);
        setImageUrl(downloadURL);
        uploadData(downloadURL);
      } catch (error) {
        console.error("Error uploading image: ", error);
        Alert.alert("Error", "Failed to upload image.");
      }
    }
  };

  return (
    <View style={tw.style("items-center mb-4")}>
      <TouchableOpacity onPress={pickImageAndUpload}>
        <Image
          source={{
            uri:
              imageUrl ||
              profileImage ||
              "https://www.pngmart.com/files/23/Profile-PNG-Photo.png",
          }}
          style={tw.style("w-36 h-36 rounded-full")}
        />
      </TouchableOpacity>
    </View>
  );
};

export default HeaderProfile;
