import { Outlet, Navigate } from "react-router";
import { useSigninCheck } from "reactfire";

const AuthLayout = () => {
  const { status, data: signInCheckResult, hasEmitted } = useSigninCheck();

  if (status === "loading" || !hasEmitted) {
    return <h1>cargando...</h1>;
  }

  if (status === "success" && signInCheckResult.signedIn) {
    return <Navigate to="/Admin/" replace />;
  }

  return (
    <>
      <Outlet />
    </>
  );
};
export default AuthLayout;
