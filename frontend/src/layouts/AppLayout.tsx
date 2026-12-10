import { NavLink, Outlet } from "react-router";

export function AppLayout() {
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
          <NavLink to="/login">Log in</NavLink>
          <NavLink to="/registration">Sign up</NavLink>
        </nav>
      </header>
      <main>
        <Outlet></Outlet>
      </main>
      <footer>JustTenderly</footer>
    </>
  );
}
