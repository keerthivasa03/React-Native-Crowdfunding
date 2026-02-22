import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Image,
} from "react-native";

const CardForm = () => {
  const [cardNumber, setCardNumber] = useState(".... .... .... 5555");
  const [cardName, setCardName] = useState("Mastercard");
  const [expiryDate, setExpiryDate] = useState("00/00");
  const [securityCode, setSecurityCode] = useState("...");
  const [country, setCountry] = useState("....");

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Credit / Debit</Text>

      <View style={styles.cardPreview}>
        <Image
          source={require("../../assets/images/mastercard.png")}
          style={styles.cardLogo}
        />
        <Text style={styles.cardNumberPreview}>
          •••• •••• •••• {cardNumber.slice(-4)}
        </Text>
        <Text style={styles.cardNamePreview}>{cardName}</Text>
        <Text style={styles.expiryPreview}>{expiryDate}</Text>
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Card number</Text>
        <TextInput
          style={styles.input}
          value={cardNumber}
          onChangeText={setCardNumber}
          keyboardType="numeric"
          placeholder="1234 5678 9012 3456"
        />
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Name on card</Text>
        <TextInput
          style={styles.input}
          value={cardName}
          onChangeText={setCardName}
          placeholder="Cardholder Name"
        />
      </View>

      <View style={styles.row}>
        <View style={[styles.formGroup, { flex: 1, marginRight: 10 }]}>
          <Text style={styles.label}>Expiry date</Text>
          <TextInput
            style={styles.input}
            value={expiryDate}
            onChangeText={setExpiryDate}
            placeholder="MM/YY"
          />
        </View>
        <View style={[styles.formGroup, { flex: 1 }]}>
          <Text style={styles.label}>Security code</Text>
          <TextInput
            style={styles.input}
            value={securityCode}
            onChangeText={setSecurityCode}
            keyboardType="numeric"
            placeholder="CVC"
            secureTextEntry
          />
        </View>
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Country</Text>
        <TextInput
          style={styles.input}
          value={country}
          onChangeText={setCountry}
          placeholder="Select country"
        />
      </View>

      <TouchableOpacity style={styles.submitButton}>
        <Text style={styles.submitButtonText}>Add</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f5f5f5",
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#333",
  },
  cardPreview: {
    backgroundColor: "#6200ee",
    borderRadius: 10,
    padding: 20,
    marginBottom: 20,
    height: 180,
    justifyContent: "space-between",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  cardLogo: {
    width: 60,
    height: 40,
    resizeMode: "contain",
    alignSelf: "flex-end",
  },
  cardNumberPreview: {
    color: "white",
    fontSize: 18,
    letterSpacing: 1,
    marginVertical: 10,
  },
  cardNamePreview: {
    color: "white",
    fontSize: 16,
  },
  expiryPreview: {
    color: "white",
    fontSize: 16,
    alignSelf: "flex-end",
  },
  formGroup: {
    marginBottom: 15,
  },
  label: {
    fontSize: 14,
    color: "#666",
    marginBottom: 5,
  },
  input: {
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 5,
    padding: 12,
    fontSize: 16,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  submitButton: {
    backgroundColor: "#6200ee",
    padding: 15,
    borderRadius: 5,
    alignItems: "center",
    marginTop: 10,
  },
  submitButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default CardForm;
