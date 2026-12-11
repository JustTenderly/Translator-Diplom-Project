import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useRegister } from "../features/auth/hooks/useRegister";

export function RegisterPage() {
  const [nickname, setNickname] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  const registerMutation = useRegister();

  const navigate = useNavigate();

  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    registerMutation.mutate(
      { nickname, email, password },
      { onSuccess: () => navigate("/dashboard", { replace: true }) },
    );
  }
  return (
    <>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="your nickname"
          value={nickname}
          onChange={(event) => setNickname(event.target.value)}
        ></input>
        <input
          type="email"
          placeholder="example@gmail.com"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        ></input>
        <input
          type="password"
          placeholder="your password"
          required
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        ></input>
        <button type="submit" disabled={registerMutation.isPending}>
          Sign up
        </button>
        <Link to="/login">Already have an account?</Link>
        {registerMutation.isError && <p>Error</p>}
      </form>
    </>
  );
}
