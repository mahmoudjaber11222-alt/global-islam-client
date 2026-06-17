import { createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { handleUser } from "../service/user";

const userContext = createContext(null);
export function UserContext({ children }) {
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  async function handleLogin(username, password) {
    setLoading(true);
    try {
      const data = await handleUser(username, password, "login");

      setUser(data?.data?.shortData);
    } catch (err) {
      console.log(err);

      setError("User login Failed, please try again later");
    } finally {
      setLoading(false);
    }
  }

  async function handleUpdate(username, password) {
    setLoading(true);
    try {
      await handleUser(username, password, "update");

      setSuccess("youre password updating, success");
    } catch (err) {
      console.log(err);

      setError("User updating Failed, please try again later");
    } finally {
      setLoading(false);
    }
  }
  // simple logout
  function handleLogout() {
    setUser(null);
  }
  // force navigate to home JUST IF USER IS: null falsy value(other falsy values means user neither exist nor not exist -- ex:At Fetching User time )

  return (
    <userContext.Provider
      value={{
        handleLogin,
        handleUpdate,
        setUser,
        error,
        success,
        loading,
        user,
        handleLogout,
      }}
    >
      {children}
    </userContext.Provider>
  );
}
export default { userContext, UserContext };
