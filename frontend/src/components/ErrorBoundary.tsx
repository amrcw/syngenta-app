import { Component, type ErrorInfo, type ReactNode } from "react";
import { Alert, Box, Button, Typography } from "@mui/material";

type Props = {
  children: ReactNode;
};

type State = {
  hasError: boolean;
};

export class ErrorBoundary extends Component<Props, State> {
  state: State = {
    hasError: false,
  };

  static getDerivedStateFromError(): State {
    return {
      hasError: true,
    };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Application error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <Box
          sx={{
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            p: 3,
          }}
        >
          <Alert severity="error">
            <Typography sx={{ fontWeight: 700 }}>
              Something went wrong.
            </Typography>
            <Button
              sx={{ mt: 2 }}
              variant="contained"
              onClick={() => window.location.reload()}
            >
              Reload
            </Button>
          </Alert>
        </Box>
      );
    }

    return this.props.children;
  }
}