import { useQueryClient } from "@tanstack/react-query";
import { NavLink, Outlet, useNavigate } from "react-router";

export function AppLayout() {
  const queryClient = useQueryClient();

  const navigate = useNavigate();

  function handleLogout() {
    localStorage.removeItem("accessToken");
    queryClient.clear();
    navigate("/", { replace: true });
  }
  return (
    <>
      <header>
        <nav>
          <NavLink to="/dashboard">Dashboard</NavLink>
          <NavLink to="/translate">Translation</NavLink>
          <NavLink to="/dictionary">Dictionary</NavLink>
          <NavLink to="/flashcard">Flashcard</NavLink>
          <NavLink to="/practice">Practice</NavLink>
          <NavLink to="/profile">Profile</NavLink>
          <button onClick={handleLogout}>Log out</button>
        </nav>
      </header>
      <main>
        <Outlet></Outlet>
      </main>
      <footer>JustTenderly</footer>
    </>
  );
}
