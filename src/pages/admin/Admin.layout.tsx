import NavBar from "@/components/ui/navBar";
import { Suspense } from "react";
import { Outlet, Navigate } from "react-router";
import { useSigninCheck } from "reactfire";
import { useUser } from "reactfire";

const AdminLayout = () => {
  const { status, data: signInCheckResult, hasEmitted } = useSigninCheck();

  console.log(status, signInCheckResult, hasEmitted);

  if (status === "loading" || !hasEmitted) {
    return <h1>Loading...</h1>;
  }

  if (!signInCheckResult.signedIn) {
    console.log("redirigiendo");
    return <Navigate to="/Auth/Login/" replace />;
  }
  return (
    <Suspense fallback={<div>loading user data</div>}>
      <AuthenticationLayout />
    </Suspense>
  );
};
export default AdminLayout;

const AuthenticationLayout = () => {
  useUser({ suspense: true });
  return (
    <>
      <NavBar />
      <div className="container mx-auto p-4">
        <Outlet />
      </div>
    </>
  );
};
