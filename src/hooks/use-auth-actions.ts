import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
  GoogleAuthProvider,
  signInWithPopup,
  type AuthError,
} from "firebase/auth";
import { useState } from "react";
import { useAuth } from "reactfire";
import { toast } from "sonner";

interface AuthActionResponse {
  success: boolean;
  error: AuthError | null;
}

export const useAuthActions = () => {
  const auth = useAuth();

  const [loading, setLoading] = useState(false);

  //* register With Email
  const register = async (data: {
    email: string;
    password: string;
    displayName: string;
  }): Promise<AuthActionResponse> => {
    setLoading(true);
    try {
      const currentUser = await createUserWithEmailAndPassword(
        auth,
        data.email,
        data.password,
      );

      if (currentUser.user) {
        await updateProfile(currentUser.user, {
          displayName: data.displayName,
        });
        console.log(`Name inicialited  ${data.displayName}`);
        await currentUser.user.reload();
      }
      console.log(`User ${data.displayName} created`);
      return { success: true, error: null };
    } catch (e) {
      console.error("error register User");
      console.error(e);
      const authError = e as AuthError;
      return { success: false, error: authError };
    } finally {
      setLoading(false);
    }
  };

  //* login with Email
  const login = async (data: {
    email: string;
    password: string;
  }): Promise<AuthActionResponse> => {
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, data.email, data.password);
      return { success: true, error: null };
    } catch (e) {
      console.error("error login winth Email");
      const authError = e as AuthError;
      return { success: true, error: authError };
    } finally {
      setLoading(false);
    }
  };

  // * Login With google
  const LoginwithGoogle = async (): Promise<AuthActionResponse> => {
    setLoading(true);
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      console.log("User signed wint Google  in Sucessfully");
      toast.success("Succesfully");
      return { success: true, error: null };
    } catch (e) {
      console.error("Error sign wit Google", e);
      toast.error("Error sign in wit Google");
      const autherror = e as AuthError;
      return { success: false, error: autherror };
    } finally {
      setLoading(false);
    }
  };

  return { loading, register, login, LoginwithGoogle };
};
