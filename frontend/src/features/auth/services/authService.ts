import { authApi } from "../../../api/authApi";
import { tokenStorage } from "../../../utils/tokenStorage";
import type {
  LoginRequest,
  RegisterRequest,
  TokenResponse,
  UserResponse,
} from "../types/authTypes";

export const authService = {
  async register(data: RegisterRequest): Promise<UserResponse> {
    return authApi.register(data);
  },

  async login(data: LoginRequest): Promise<TokenResponse> {
    const tokenResponse = await authApi.login(data);
    tokenStorage.setAccessToken(tokenResponse.access_token);
    return tokenResponse;
  },

  logout(): void {
    tokenStorage.clearAccessToken();
  },
};