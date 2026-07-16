import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";

import { authService } from "../services/authService";
import { useAuthContext } from "../context/AuthContext";
import type { LoginRequest, RegisterRequest } from "../types/authTypes";

export function useLoginMutation() {
  const navigate = useNavigate();
  const { setToken } = useAuthContext();

  return useMutation({
    mutationFn: (data: LoginRequest) => authService.login(data),
    onSuccess: (data) => {
      setToken(data.access_token);
      navigate("/dashboard", { replace: true });
    },
  });
}

export function useRegisterMutation() {
  const navigate = useNavigate();

  return useMutation({
    mutationFn: (data: RegisterRequest) => authService.register(data),
    onSuccess: () => {
      navigate("/login", { replace: true });
    },
  });
}