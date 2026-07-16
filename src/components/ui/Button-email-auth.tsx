import { useAuthActions } from "@/hooks/use-auth-actions";
import { Button } from "./button";
import { Mail } from "lucide-react";

interface Props {
  type: "Register" | "login";
  loading: boolean;
}

const ButtonEmailAuth = ({ type, loading }: Props) => {
  const { LoginwithGoogle } = useAuthActions();

  return (
    <>
      <Button onClick={LoginwithGoogle} disabled={loading} variant={"outline"}>
        <Mail className="mr-2" />
        {type === "login" ? "login with Google" : "register with Google"}
      </Button>
    </>
  );
};
export default ButtonEmailAuth;
