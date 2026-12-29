import { createContext, useCallback, useState } from "react";
import { clearAccess } from "../service/ai";

const userContext = createContext(null);
export function UserContext({ children }) {
  // Keep admin credentials in memory, shared across sign-in and dashboard routes.
  const [user, setUser] = useState(null);
  const handleLogout = useCallback(() => {
    clearAccess();
    setUser(null);
  }, []);
  return (
    <userContext.Provider value={{ setUser, user, handleLogout }}>
      {children}
    </userContext.Provider>
  );
}
export default { userContext, UserContext };
