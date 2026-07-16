import { Button } from "@/components/ui/button";
import { useAdminActions } from "@/hooks/use-admin-actions";
import { useUser, useAuth } from "reactfire";

const DashboardPage = () => {
  const auth = useAuth();
  const { data: user } = useUser();
  const { logout } = useAdminActions();
  return (
    <div>
      <h1>{user!.displayName}</h1>
      <p>{user!.email}</p>
      <Button variant={"destructive"} onClick={logout}>
        Sign out
      </Button>
    </div>
  );
};
export default DashboardPage;
