import { updateProfile, type AuthError } from "firebase/auth";
import { useState } from "react";
import { useUser } from "reactfire";
import { toast } from "sonner";

interface ProfileActions {
  success: boolean;
  error: AuthError | null;
}

export const useProfileActions = () => {
  const [loading, setLoading] = useState(false);
  const { data: user } = useUser();

  const updateUserProfile = async (data: {
    displayName?: string;
    photoURL?: string;
  }): Promise<ProfileActions> => {
    setLoading(true);
    try {
      if (!user) {
        throw new Error(" User is not athenticated");
      }
      //todo si esta autenticado el usuario
      await updateProfile(user, {
        displayName: data.displayName || user.displayName,
        photoURL: data.photoURL || user.photoURL,
      });
      toast.success("update data");
      return { success: true, error: null };
    } catch (e) {
      const profileError = e as AuthError;
      toast.error(profileError.message);
      return { success: false, error: profileError };
    } finally {
      setLoading(false);
    }
  };

  return { loading, updateUserProfile };
};
