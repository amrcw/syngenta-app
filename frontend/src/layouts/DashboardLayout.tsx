import { Button, Container, Stack, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

import { useAuthContext } from "../features/auth/context/AuthContext";

export function DashboardLayout() {
  const navigate = useNavigate();
  const { logout } = useAuthContext();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <Container sx={{ py: 4 }}>
      <Stack spacing={3}>
        <Typography
          variant="h4"
          sx={{ fontWeight: 700 }}
        >
          Dashboard
        </Typography>

        <Typography>You are authenticated.</Typography>

        <Button variant="outlined" onClick={handleLogout}>
          Logout
        </Button>
      </Stack>
    </Container>
  );
}