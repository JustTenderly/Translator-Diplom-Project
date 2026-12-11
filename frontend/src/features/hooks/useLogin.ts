import { useMutation } from "@tanstack/react-query";
import { login } from "../auth/auth.api";

export function useLogin() {
  const loginMutation = useMutation({
    mutationFn: login,
    onSuccess: (data) => {
      localStorage.setItem("accessToken", data.accessToken);
    },
  });

  return loginMutation;
}
