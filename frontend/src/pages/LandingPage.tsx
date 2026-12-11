import { Link } from "react-router";

export function LandingPage() {
  return (
    <>
      <h1>Landing Page</h1>
      <h2>Welcome!</h2>

      <Link to="/login">Log In</Link>
      <Link to="/registration">Sign Up</Link>
    </>
  );
}
