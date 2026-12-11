export type LoginRequest = {
  email: string;
  password: string;
};

export type RegisterRequest = {
  email: string;
  password: string;
  nickname?: string;
};

export type AuthResponse = {
  accessToken: string;
};
