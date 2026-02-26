import axios from "axios";
import React, { createContext, useEffect, useState } from "react";
import { headersObjeData } from "../helpers/headersObj";

export const AuthContext = createContext();
export default function AuthContextProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [userData, setUserData] = useState();

  async function getLoggedInUserData() {
    try {
      const { data } = await axios.get(
        "https://route-posts.routemisr.com/users/profile-data",
        headersObjeData,
      );
      //   console.log(data, "from user data func");
      setUserData(data.data.user);
    } catch (err) {
      console.log(err, " userData");
    }
  }

  useEffect(() => {
    getLoggedInUserData();
  }, []);

  return (
    <AuthContext.Provider value={{ token, setToken, userData }}>
      {children}
    </AuthContext.Provider>
  );
}
