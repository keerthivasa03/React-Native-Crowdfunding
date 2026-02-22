import { onAuthStateChanged, signOut } from "firebase/auth";
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { auth } from "../config/firebase";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState("");
  const [loading, setLoading] = useState(false);
  const [initialloading, setInitialLoading] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUser(user);
      } else {
        setUser(null);
      }
      setInitialLoading(false);
      setLoading(false);
    });
    return unsubscribe;
  }, []);
  const logout = () => {
    signOut(auth).then(() => {
      setUser(null);
    });
  };
  const memoedvalue = useMemo(() => {
    return { user, loading, setUser, setLoading, logout };
  }, [user, loading]);
  return (
    <AuthContext.Provider value={memoedvalue}>
      {!initialloading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};
