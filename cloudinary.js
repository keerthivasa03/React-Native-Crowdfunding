import { Cloudinary } from "cloudinary-react-native";

const cloudinary = new Cloudinary({
  cloud_name: "keerthi_cf_rn", // Replace with your Cloudinary cloud name
  api_key: "872838968717987", // Replace with your Cloudinary API key (as a string)
  api_secret: "BAUD4xbPIZDh5t_Q9ba4bB_Tylo", // Replace with your Cloudinary API secret
});

export const uploadImage = async (imageUri) => {
  try {
    const response = await cloudinary.upload(imageUri, {
      upload_preset: "react_native_upload", // Replace with your upload preset
    });
    console.log("Image uploaded:", response.secure_url);
    return response.secure_url; // URL of the uploaded image
  } catch (error) {
    console.error("Error uploading image:", error);
    throw new Error("Failed to upload image. Please try again.");
  }
};
