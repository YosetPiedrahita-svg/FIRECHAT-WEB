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
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className=" max-w-md w-full">
        <Outlet />
      </div>
    </div>
  );
};
export default AuthLayout;
