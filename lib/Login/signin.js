import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../config/firebase";
import { Alert } from "react-native";

const signIn = (email, password, setLoading) => {
  if (password.trim() === "" || email.trim() === "") {
    Alert.alert("Oh no!", "You have not entered all details.");
    return;
  }
  setLoading(true);
  signInWithEmailAndPassword(auth, email, password)
    .then(({ user }) => {
      console.log(user);
      setLoading(false);
    })
    .catch(() => {
      setLoading(false);
    });
};
export default signIn;
