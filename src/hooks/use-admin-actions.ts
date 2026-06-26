import type { AuthError } from "firebase/auth";
import { useState } from "react";
import { useAuth } from "reactfire";

interface AdminActionResponse {
  success: boolean;
  error: AuthError | null;
}

export const useAdminActions = () => {
  const [loading, setLoading] = useState(false);
  const auth = useAuth();

  const logout = async (): Promise<AdminActionResponse> => {
    setLoading(true);
    try {
      await auth.signOut();
      console.log("user logaut");
      return { success: true, error: null };
    } catch (e) {
      const useError = e as AuthError;
      console.error("error logaut acount", e);
      return { success: false, error: useError };
    } finally {
      setLoading(false);
    }
  };
  return { loading, logout };
};
