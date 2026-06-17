import { useState } from "react";
import { useNavigate } from "react-router";
import useInput from "./useInput";
import useUser from "./useUser";
import { handleUser } from "../service/user";

export default function useSignIn() {
  const [emialValue, handleEmailValueChange] = useInput("");
  const [passwordValue, handlePasswordValueChange] = useInput("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { setUser } = useUser();
  const navigate = useNavigate();
  //
  async function handleSignIn() {
    setError("");
    if (emialValue.length < 3 || passwordValue.length < 3) {
      setError("Email/Password must be at least 3-characteres .");
      return;
    }
    setLoading(true);
    const data = await handleUser(emialValue, passwordValue);
    if (data?.data) {
      setUser({ ...data?.data?.shortData, token: data?.data?.token });
      navigate("/dashboard/overview");
    }
    setError(data?.error);
    setLoading(false);
  }

  return {
    values: { emialValue, passwordValue },
    handleres: {
      handleEmailValueChange,
      handlePasswordValueChange,
      setLoading,
      setError,
      handleUser,
      handleSignIn,
    },
    loaderes: { loading },
    error: { error },
  };
}
