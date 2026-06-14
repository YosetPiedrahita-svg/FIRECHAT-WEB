import { Outlet, Navigate } from "react-router";
import { useSigninCheck } from "reactfire";

const AdminLayout = () => {
  const { status, data: signInCheckResult, hasEmitted } = useSigninCheck();

  console.log(status, signInCheckResult, hasEmitted);

  if (status === "loading" || !hasEmitted) {
    return <h1>Loading...</h1>;
  }

  if (!signInCheckResult.signedIn) {
    console.log("redirigiendo");
    return <Navigate to="/Auth/Login" replace />;
  }
  return (
    <>
      <Outlet />
    </>
  );
};
export default AdminLayout;
