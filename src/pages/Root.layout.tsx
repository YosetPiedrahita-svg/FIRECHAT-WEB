import { Outlet } from "react-router";
import { Toaster } from "sonner";

const RootLayout = () => {
  return (
    <>
      <Outlet />
      <Toaster richColors position="top-right" />
    </>
  );
};
export default RootLayout;
