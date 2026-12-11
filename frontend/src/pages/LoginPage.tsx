import React, { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useLogin } from "../features/auth/hooks/useLogin";

export function LoginPage() {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  const loginMutation = useLogin();
  const navigate = useNavigate();

  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    loginMutation.mutate(
      { email, password },
      { onSuccess: () => navigate("/dashboard", { replace: true }) },
    );
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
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
        <button type="submit" disabled={loginMutation.isPending}>
          Log in
        </button>
        <Link to="/registration">Don't have an account?</Link>
        {loginMutation.isError && <p>Error</p>}
      </form>
    </>
  );
}
