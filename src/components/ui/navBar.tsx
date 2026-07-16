import { useAdminActions } from "@/hooks/use-admin-actions";
import { NavLink } from "react-router";
import { Button } from "./button";
import {
  LayoutDashboard,
  MessageCircle,
  User,
  ClipboardList,
  type LucideIcon,
} from "lucide-react";

import { cn } from "@/lib/utils";
//todo campos de datos de cada pagina
interface NavItem {
  name: string;
  to: string;
  end?: boolean;
  icon: LucideIcon;
}

const NavBar = () => {
  //todo es valido un arreglo de objetos desde que todos tengan los campos
  const navigations: NavItem[] = [
    { name: "Dashboard", to: "/Admin", end: true, icon: LayoutDashboard },
    { name: "Profile", to: "/Admin/Profile", icon: MessageCircle },
    { name: "Chat", to: "/Admin/Chat", icon: User },
    { name: "Task", to: "/Admin/Tasks", icon: ClipboardList },
  ];

  const { logout } = useAdminActions();

  return (
    <header className="shadow-md border-b">
      <nav className="flex  p-4 gap-4">
        {navigations.map((item) => (
          <NavLink
            key={item.name}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              cn(
                "text-black hover:text-red-600 flex items- gap-2",
                isActive && "text-blue-800 font-semibold",
              )
            }
          >
            <item.icon />
            {item.name}
          </NavLink>
        ))}
        <Button onClick={logout} className="hover:bg-red-600 ml-auto">
          <User />
          Logout
        </Button>
      </nav>
    </header>
  );
};
export default NavBar;
