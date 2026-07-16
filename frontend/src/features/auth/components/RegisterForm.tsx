import { zodResolver } from "@hookform/resolvers/zod";
import {
  Alert,
  Button,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { useForm } from "react-hook-form";

import { useRegisterMutation } from "../hooks/useAuthMutations";
import { registerSchema } from "../schemas/authSchemas";
import type { RegisterFormData } from "../schemas/authSchemas";

export function RegisterForm() {
  const registerMutation = useRegisterMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  });

  const onSubmit = (data: RegisterFormData) => {
    registerMutation.mutate(data);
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
        Register
      </Typography>

      {registerMutation.isError && (
        <Alert severity="error">Registration failed. Email may already exist.</Alert>
      )}

      <TextField
        label="Name"
        fullWidth
        {...register("name")}
        error={Boolean(errors.name)}
        helperText={errors.name?.message}
      />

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
        disabled={registerMutation.isPending}
      >
        {registerMutation.isPending ? "Creating account..." : "Register"}
      </Button>
    </Stack>
  );
}