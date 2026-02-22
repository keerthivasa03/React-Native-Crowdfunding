import { createUserWithEmailAndPassword } from "firebase/auth";
import { Alert } from "react-native";
import { auth } from "../../config/firebase";

const signup = (name, email, password, phone, setLoading) => {
  if (
    name.trim() === "" ||
    email.trim() === "" ||
    password.trim() === "" ||
    phone.trim() === ""
  ) {
    Alert.alert("Oh no!", "You have not entered all details.", [
      { text: "OK", onPress: () => console.log("OK pressed") },
    ]);
    return;
  }
  setLoading(true);
  createUserWithEmailAndPassword(auth, email, password)
    .then(({ user }) => {
      updateProfile(user, { displayName: name });
      setLoading(false);
    })
    .catch((e) => {
      setLoading(false);
    });
};

export default signup;
