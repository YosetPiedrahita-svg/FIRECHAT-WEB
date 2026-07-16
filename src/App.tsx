import { Route, Routes } from "react-router";
import HomePage from "./pages/public/Home.page";
import NotFoundPage from "./pages/public/Not-found.page";
import LoginPage from "./pages/auth/Login.page";
import RegisterPage from "./pages/auth/Register.page";
import DashboardPage from "./pages/admin/Dashboard.page";
import ProfilePage from "./pages/admin/Profile.page";
import ChatPage from "./pages/admin/Chat.page";

import RootLayout from "./pages/Root.layout";
import PublicLayout from "./pages/public/Public.layout";
import AuthLayout from "./pages/auth/Auth.layout";
import AdminLayout from "./pages/admin/Admin.layout";
import TaskPage from "./pages/admin/Task.page";

const App = () => {
  return (
    <>
      <Routes>
        <Route element={<RootLayout />}>
          {/* Public*/}
          <Route element={<PublicLayout />} />
          {/*Index tma el valor base en este caso el / */}
          <Route index element={<HomePage />} />
          <Route path="*" element={<NotFoundPage />} />

          {/* auth*/}
          <Route path="Auth" element={<AuthLayout />}>
            <Route path="Login" element={<LoginPage />} />
            <Route path="Register" element={<RegisterPage />} />
          </Route>

          {/*admin */}
          <Route path="Admin" element={<AdminLayout />}>
            <Route index element={<DashboardPage />}></Route>
            <Route path="Profile" element={<ProfilePage />}></Route>
            <Route path="Chat" element={<ChatPage />}></Route>
            <Route path="Tasks" element={<TaskPage />}></Route>
          </Route>
        </Route>
      </Routes>
    </>
  );
};
export default App;
