import { createStackNavigator } from "@react-navigation/stack";
import React from "react";
import { useAuth } from "../../hooks/useAuth";
import IntroScreen from "../Intro/IntroScreen";
import LoginScreen from "../Login/LoginScreen";
import TabBottom from "../Tabs/TabBottom";
import DonationList from "../../components/Donation/DonationList";
import DonationScreen from "../Donation/DonationScreen";
import DetailedDonation from "../Donation/DetailedDonation";
import BeneficiaryDetails from "../../components/Fundraiser/BeneficiaryDetails";
import CauseDetails from "../../components/Fundraiser/CauseDetails";
import ElaborateCauseDeatils from "../../components/Fundraiser/ElaborateCauseDeatils";
import ProofDetails from "../../components/Fundraiser/ProofDetails";
import HomeScreen from "../Home/HomeScreen";
import PDFViewer from "../../components/Donation/PdfViewer";
import ProfileScreen from "../Profile/ProfileScreen";
import FundraiserScreen from "../Fundraiser/FundraiserScreen";
import PaymentOptions from "../payment/PaymentOptions";
import CardForm from "../payment/Card";

const Stack = createStackNavigator();

const Navigator = () => {
  const { user } = useAuth();
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {user ? (
        <>
          <Stack.Screen name="Main" component={TabBottom} />
          <Stack.Screen name="Donation" component={DonationScreen} />
          <Stack.Screen name="DonationDetails" component={DetailedDonation} />
          <Stack.Screen name="PdfView" component={PDFViewer} />
          <Stack.Screen name="Profile" component={ProfileScreen} />
          <Stack.Screen name="FundraiserScreen" component={FundraiserScreen} />
          <Stack.Screen name="PaymentOption" component={PaymentOptions} />
          <Stack.Screen name="Card" component={CardForm} />
        </>
      ) : (
        <>
          <Stack.Screen name="Intro" component={IntroScreen} />
          <Stack.Screen name="Login" component={LoginScreen} />
        </>
      )}
    </Stack.Navigator>
  );
};

export default Navigator;
