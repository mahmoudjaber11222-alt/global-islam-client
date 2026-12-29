import { useState } from "react";
import { useNavigate } from "react-router";
import useInput from "./useInput";
import useUser from "./useUser";
import { login } from "../service/user";

export default function useSignIn() {
  const [emialValue, handleEmailValueChange] = useInput("");
  const [passwordValue, handlePasswordValueChange] = useInput("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { setUser } = useUser();
  const navigate = useNavigate();
  //
  async function handleSignIn() {
    if (loading) return;
    setError("");
    if (!emialValue.trim() || !passwordValue) {
      setError("Enter your username and password.");
      return;
    }
    setLoading(true);
    try {
      const user = await login(emialValue.trim(), passwordValue);
      setUser(user);
      navigate("/dashboard/overview", { replace: true });
    } catch (err) {
      setError(err.status === 401 ? "Incorrect username or password." : err.message);
    } finally {
      setLoading(false);
    }
  }

  return {
    values: { emialValue, passwordValue },
    handleres: {
      handleEmailValueChange,
      handlePasswordValueChange,
      setLoading,
      setError,
      handleSignIn,
    },
    loaderes: { loading },
    error: { error },
  };
}
