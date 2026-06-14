import { useUser, useAuth } from "reactfire";

const DashboardPage = () => {
  const auth = useAuth();
  const { data: user } = useUser();

  return (
    <div>
      <h1>{user?.displayName ? user.displayName : "Guest"}</h1>
      <p>{user?.email ? user.email : "Not provider"}</p>
      <button
        onClick={() => {
          auth.signOut();
        }}
      >
        Sign out
      </button>
    </div>
  );
};
export default DashboardPage;
