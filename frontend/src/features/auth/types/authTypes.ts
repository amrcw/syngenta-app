export type RegisterRequest = {
  name: string;
  email: string;
  password: string;
};

export type UserResponse = {
  id: number;
  name: string;
  email: string;
  role: string;
  created_at: string;
};

export type LoginRequest = {
  email: string;
  password: string;
};

export type TokenResponse = {
  access_token: string;
  token_type: string;
};

export type AuthState = {
  accessToken: string | null;
  isAuthenticated: boolean;
};