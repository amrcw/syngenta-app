import { Link as RouterLink } from "react-router-dom";
import { Box, Link, Typography } from "@mui/material";

import { AuthLayout } from "../../../layouts/AuthLayout";
import { LoginForm } from "../components/LoginForm";

export default function LoginPage() {
  return (
    <AuthLayout>
      <LoginForm />

      <Box sx={{ mt: 3, textAlign: "center" }}>
        <Typography variant="body2">
          Don&apos;t have an account?{" "}
          <Link component={RouterLink} to="/register">
            Register
          </Link>
        </Typography>
      </Box>
    </AuthLayout>
  );
}