import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { useAuth } from "reactfire";

const RegisterPage = () => {
  const auth = useAuth();
  const handleClickGoogle = async () => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      console.log("User signed wint Google  in Sucessfully");
    } catch (e) {
      console.error("Error sign wit Google", e);
    }
  };
  return (
    <>
      <div>
        <h1>Register</h1>
        <button onClick={handleClickGoogle}>click on me</button>
      </div>
    </>
  );
};
export default RegisterPage;
