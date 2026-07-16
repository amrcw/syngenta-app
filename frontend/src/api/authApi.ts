
import { axiosClient } from "./axiosClient";
import type {
  LoginRequest,
  RegisterRequest,
  TokenResponse,
  UserResponse,
} from "../features/auth/types/authTypes";


export const authApi = {
  async register(data: RegisterRequest): Promise<UserResponse> {
    const response = await axiosClient.post<UserResponse>("/auth/register", data);
    return response.data;
  },

  async login(data: LoginRequest): Promise<TokenResponse> {
    const response = await axiosClient.post<TokenResponse>("/auth/login", data);
    return response.data;
  },
};

// export const registerUser = async (
//   data: RegisterRequest
// ): Promise<UserResponse> => {
//   const response = await axiosClient.post<UserResponse>(
//     "/auth/register",
//     data
//   );

//   return response.data;
// };

// export const loginUser = async (
//   data: LoginRequest
// ): Promise<TokenResponse> => {
//   const response = await axiosClient.post<TokenResponse>(
//     "/auth/login",
//     data
//   );

//   return response.data;
// };