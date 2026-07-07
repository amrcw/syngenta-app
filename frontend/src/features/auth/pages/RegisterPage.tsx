import { Link as RouterLink } from "react-router-dom";
import { Box, Link, Typography } from "@mui/material";

import { AuthLayout } from "../../../layouts/AuthLayout";
import { RegisterForm } from "../components/RegisterForm";

export default function RegisterPage() {
  return (
    <AuthLayout>
      <RegisterForm />

      <Box sx={{ mt: 3, textAlign: "center" }}>
        <Typography variant="body2">
          Already have an account?{" "}
          <Link component={RouterLink} to="/login">
            Login
          </Link>
        </Typography>
      </Box>
    </AuthLayout>
  );
}