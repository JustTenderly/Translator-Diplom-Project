import { useMutation } from "@tanstack/react-query";
import { register } from "../api/auth.api";

export function useRegister() {
  const registerMutation = useMutation({
    mutationFn: register,
    onSuccess: (data) => {
      localStorage.setItem("accessToken", data.accessToken);
    },
  });

  return registerMutation;
}
