import { Outlet } from "react-router";
import { Toaster } from "sonner";

const RootLayout = () => {
  return (
    <>
      <header>header</header>
      <Outlet />
      <Toaster richColors position="top-right" />
      <footer>footer</footer>
    </>
  );
};
export default RootLayout;
