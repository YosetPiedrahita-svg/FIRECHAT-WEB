import { Button } from "@/components/ui/button";
import { useAuthActions } from "../../hooks/use-auth-actions";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
const Registerpage = () => {
  const { LoginwithGoogle } = useAuthActions();
  return (
    <Card>
      <CardHeader>
        <CardTitle>login</CardTitle>
        <CardDescription> login with google or Email</CardDescription>
      </CardHeader>
      <CardContent>...</CardContent>
      <CardFooter>
        <Button onClick={LoginwithGoogle}>sign in with google</Button>
      </CardFooter>
    </Card>
  );
};
export default Registerpage;
