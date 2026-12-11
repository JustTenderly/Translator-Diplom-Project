import { api } from "../../../axios/api";
import type {
  AuthResponse,
  LoginRequest,
  RegisterRequest,
} from "../types/auth.types";

export async function login({
  email,
  password,
}: LoginRequest): Promise<AuthResponse> {
  const response = await api.post<AuthResponse>("/auth/login", {
    email,
    password,
  });

  return response.data;
}

export async function register({
  email,
  password,
  nickname,
}: RegisterRequest): Promise<AuthResponse> {
  const response = await api.post<AuthResponse>("/auth/register", {
    email,
    password,
    nickname,
  });

  return response.data;
}
