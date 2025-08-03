import { useContext } from "react";
import AuthContext from "../context/AuthContext";

const useAuth = () => {
  return useContext(AuthContext); // returns { user, login, logout }
};

export default useAuth;
