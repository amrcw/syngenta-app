import { zodResolver } from "@hookform/resolvers/zod";
import {
  Alert,
  Button,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { useForm } from "react-hook-form";

import { useLoginMutation } from "../hooks/useAuthMutations";
import { loginSchema } from "../schemas/authSchemas";
import type { LoginFormData } from "../schemas/authSchemas";

export function LoginForm() {
  const loginMutation = useLoginMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = (data: LoginFormData) => {
    loginMutation.mutate(data);
  };

  return (
    <Stack
      component="form"
      onSubmit={handleSubmit(onSubmit)}
      spacing={2.5}
      sx={{ width: "100%" }}
    >
      <Typography
        variant="h4"
        sx={{ fontWeight: 700 }}
      >
        Login
      </Typography>

      {loginMutation.isError && (
        <Alert severity="error">Invalid email or password.</Alert>
      )}

      <TextField
        label="Email"
        type="email"
        fullWidth
        {...register("email")}
        error={Boolean(errors.email)}
        helperText={errors.email?.message}
      />

      <TextField
        label="Password"
        type="password"
        fullWidth
        {...register("password")}
        error={Boolean(errors.password)}
        helperText={errors.password?.message}
      />

      <Button
        type="submit"
        variant="contained"
        size="large"
        disabled={loginMutation.isPending}
      >
        {loginMutation.isPending ? "Logging in..." : "Login"}
      </Button>
    </Stack>
  );
}